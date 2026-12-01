import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createBuildInfo, writeBuildManifest } from './build-info.mjs';

const exec = promisify(execFile);

const root = resolve(fileURLToPath(new URL('../../../', import.meta.url)));
const commit = process.env.CF_PAGES_COMMIT_SHA
    || process.env.GITHUB_SHA
    || process.env.APP_COMMIT_SHA;
const dirty = process.env.APP_BUILD_DIRTY;

try {
    const commitFromGit = async () => {
        const { stdout } = await exec('git', ['-C', root, '-c', `safe.directory=${root}`, 'rev-parse', 'HEAD'], { encoding: 'utf8' });
        return stdout.trim();
    };
    const resolvedCommit = commit || await commitFromGit();
    const isDirty = dirty || (commit ? 'false' : undefined);
    const buildInfo = await createBuildInfo({
        root,
        commit: resolvedCommit,
        ...(isDirty ? { dirty: isDirty } : {}),
    });
    await writeBuildManifest(resolve(root, 'frontend-dist/.sanyue-build.json'), buildInfo);
    process.stdout.write(`${JSON.stringify(buildInfo)}\n`);
} catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
}
