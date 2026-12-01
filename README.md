<div align="center">
    <a href="https://github.com/MarSeventh/CloudFlare-ImgBed">
        <picture>
            <source media="(prefers-color-scheme: dark)" srcset="readme/animated-banner-dark.apng" />
            <source media="(prefers-color-scheme: light)" srcset="readme/animated-banner-light.apng" />
            <img width="80%" alt="Animated CloudFlare ImgBed Logo" src="readme/animated-banner-light.apng" />
        </picture>
    </a>
    <p><em>🗂️ Beyond image hosting: an all-in-one, open-source file management hub.</em></p>
    <p>
        <a href="https://github.com/MarSeventh/CloudFlare-ImgBed/blob/main/README_zh.md">简体中文</a> &nbsp;·&nbsp; <a href="https://github.com/MarSeventh/CloudFlare-ImgBed/blob/main/README.md">English</a> &nbsp;·&nbsp; <a href="https://cfbed.sanyue.de/en">Official Website</a> &nbsp;·&nbsp; <a href="https://t.me/sanyue_club">Telegram Channel</a> &nbsp;·&nbsp; <a href="https://github.com/MarSeventh/CloudFlare-ImgBed/discussions/categories/announcements">Announcements</a>
    </p>
    <p align="center">
        <a href="https://github.com/MarSeventh/CloudFlare-ImgBed/blob/main/LICENSE"><img src="https://img.shields.io/github/license/MarSeventh/CloudFlare-ImgBed" alt="License" /></a>
        <a href="https://github.com/MarSeventh/CloudFlare-ImgBed/releases"><img src="https://img.shields.io/github/release/MarSeventh/CloudFlare-ImgBed" alt="latest version" /></a>
        <a href="https://hub.docker.com/r/marseventh/cloudflare-imgbed"><img src="https://img.shields.io/docker/pulls/marseventh/cloudflare-imgbed" alt="Docker Pulls" /></a>
        <a href="https://github.com/MarSeventh/CloudFlare-ImgBed/stargazers"><img src="https://img.shields.io/github/stars/MarSeventh/CloudFlare-ImgBed" alt="Stars" /></a>
        <a href="https://github.com/MarSeventh/CloudFlare-ImgBed/network/members"><img src="https://img.shields.io/github/forks/MarSeventh/CloudFlare-ImgBed" alt="Forks" /></a>
        <a href="https://t.me/sanyue_club"><img src="https://img.shields.io/badge/-Sanyue-26A5E4?logo=telegram&logoColor=white" alt="Telegram Sanyue" /></a>
    </p>
    <p align="center">
        <a href="https://trendshift.io/repositories/14324" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14324" alt="GitHub Trending" width="250" /></a>
        <a href="https://atomgit.com/MarSeventh/CloudFlare-ImgBed" target="_blank"><img src="https://atomgit.com/MarSeventh/CloudFlare-Imgbed/star/new_badge.svg" alt="G-star" width="250" /></a>
        <a href="https://hellogithub.com/repository/MarSeventh/CloudFlare-ImgBed" target="_blank"><img src="https://api.hellogithub.com/v1/widgets/recommend.svg?rid=71d65ace215945b0909d4c75c31b9fcb&claim_uid=6DsuqF4hInJWerv&theme=neutral" alt="Featured｜HelloGitHub" width="250" /></a>
    </p>
</div>

---

# 1. 💡 Introduction

CloudFlare ImgBed is a self-hosted image and file hosting solution for Docker and serverless environments, bringing **Telegram**, **Discord**, **Cloudflare R2**, **S3-compatible storage**, **Hugging Face**, **WebDAV**, and more into one management interface. It provides file management, authentication, directory organization, content moderation, a RESTful API, and WebDAV, with a growing range of personalized AI capabilities such as image tag recognition. It is suited to personal image hosting, website asset management, and lightweight file distribution. **[View all features →](https://cfbed.sanyue.de/en/guide/features.html)**

https://github.com/user-attachments/assets/5de3b74c-7d55-44f0-834e-0728e4c3e873

**Architecture at a glance**

![CloudFlare ImgBed architecture: client interfaces, portable service runtimes, database compatibility, unified storage channels, and extensible AI capabilities](readme/architecture.apng)

Built on an isomorphic core, the engine runs seamlessly across Pages, Workers, and Docker with adaptive persistence over KV, D1, or SQLite. Metadata and file payloads are strictly decoupled via dedicated adapters, while intelligent channel routing guarantees high availability through load balancing and auto-failover—all augmented by an AI-native workflow framework that brings configurable models, prompts, and structured outputs directly into your file pipeline.

## 🤝 Partners

<table width="100%">
  <tr>
    <td align="center" width="16%"><strong><a href="https://www.cloudflare.com/">Cloudflare</a></strong></td>
    <td align="center" width="22%"><a href="https://www.cloudflare.com/"><img src="readme/partners/cloudflare-logo.png" alt="Cloudflare logo" height="25"></a></td>
    <td><sub>Selected for Project Alexandria, receiving advanced CDN acceleration and security protection.</sub></td>
  </tr>
  <tr>
    <td align="center" width="16%"><strong><a href="https://edgeone.ai/?from=github">EdgeOne</a></strong></td>
    <td align="center" width="22%"><a href="https://edgeone.ai/?from=github"><picture><source media="(prefers-color-scheme: dark)" srcset="readme/partners/edgeone-logo-dark.png"><img src="readme/partners/edgeone-logo.png" alt="EdgeOne logo" height="25"></picture></a></td>
    <td><sub>Selected for the developer partnership program, receiving advanced CDN acceleration and security protection</sub></td>
  </tr>
  <tr>
    <td align="center" width="16%"><strong><a href="https://www.hncloud.com/activity/activity_2026summer.html?k=MarSeventh">Hncloud</a></strong></td>
    <td align="center" width="22%"><a href="https://www.hncloud.com/activity/activity_2026summer.html?k=MarSeventh"><picture><source media="(prefers-color-scheme: dark)" srcset="readme/partners/hncloud-logo-dark.png"><img src="readme/partners/hncloud-logo.png" alt="HuaNa Cloud logo" height="25"></picture></a></td>
    <td><sub>Provides stable and high-quality cloud computing resources. Sign up via our link for exclusive discounts!</sub></td>
  </tr>
  <tr>
    <td align="center" width="16%"><strong><a href="https://www.svyun.com/recommend/AELZ0UeMz8K11Zg7pEXC">Svyun</a></strong></td>
    <td align="center" width="22%"><a href="https://www.svyun.com/recommend/AELZ0UeMz8K11Zg7pEXC"><picture><source media="(prefers-color-scheme: dark)" srcset="readme/partners/svyun-logo-dark.png"><img src="readme/partners/svyun-logo.png" alt="SuWei Cloud logo" height="25"></picture></a></td>
    <td><sub>Provides stable and high-quality cloud computing resources. Sign up via our link for exclusive discounts!</sub></td>
  </tr>
  <tr>
    <td align="center" width="16%"><strong><a href="https://linux.do/t/topic/2578561">Linux DO</a></strong></td>
    <td align="center" width="22%"><a href="https://linux.do/t/topic/2578561"><picture><source media="(prefers-color-scheme: dark)" srcset="readme/partners/linuxdo-logo.png"><img src="readme/partners/linuxdo-logo-light.png" alt="Linux DO logo" height="25"></picture></a></td>
    <td><sub>Provides community support</sub></td>
  </tr>
</table>


# 2. 🖥️ Demo

**Demo Address**: [CloudFlare ImgBed](https://cfbed.1314883.xyz/) · **Access Password**: `cfbed`

![CloudFlare ImgBed project poster](readme/海报.png)

<details>
    <summary>Other page screenshots</summary>

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Login Page</strong><br>
      <img src="readme/login.png" alt="Login Page" width="100%">
    </td>
    <td align="center" width="50%">
      <strong>Upload Progress</strong><br>
      <img src="readme/uploading.png" alt="Upload Progress" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>File Management</strong><br>
      <img src="readme/dashboard.png" alt="File Management" width="100%">
    </td>
    <td align="center" width="50%">
      <strong>User Management</strong><br>
      <img src="readme/customer-config.png" alt="User Management" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Status Page</strong><br>
      <img src="readme/status-page.png" alt="Status Page" width="100%">
    </td>
    <td align="center" width="50%">
      <strong>Public Gallery</strong><br>
      <img src="readme/public-gallery.png" alt="Public Gallery" width="100%">
    </td>
  </tr>
</table>

</details>

# 3. 📚 Documentation & Updates

## 📖 Documentation

The documentation covers deployment, storage configuration, feature usage, RESTful API integration, WebDAV, version upgrades, and troubleshooting. Whether you are deploying the project for the first time or maintaining an existing instance, you can find the relevant instructions here.

**[Read the full documentation →](https://cfbed.sanyue.de/en)**

## 📝 Changelog

Follow the latest features, bug fixes, compatibility changes, and upgrade notes.

[![Recent Updates](https://recent-update.cfbed.sanyue.de/en)](https://cfbed.sanyue.de/en/guide/update-log.html)

## 🎬 Video Compression

Videos can be compressed just like images: open **Upload Settings → File Preprocessing**, enable video compression, then choose the **compression rate**, **target file size** and **compression threshold**. The compressed file is stored through the existing upload channel. Image compression settings and existing image uploads are unaffected.

### Frontend: browser-local compression (default)

Compression **runs locally in the browser** (`MediaRecorder` + `canvas.captureStream` re-encoding) and does not need server ffmpeg, so **Cloudflare Workers / Pages deployments work too** — there is no "no compression backend" 503:

- Enabled by default in **Upload Settings → File Preprocessing** (rate 50% — a clarity/size balance you can adjust, threshold 5 MB, target size 0 i.e. rate only, max input 100 MB, output max edge 1920px so resolution is not reduced unnecessarily); image compression defaults to a 1 MB threshold, a 0.8 MB target and WebP conversion on.
- Live Photo's embedded video shares the same browser encoder, with its own independent settings.
- The browser needs `MediaRecorder` support and must be able to decode the source. If decoding fails, encoding times out, or the output is not meaningfully smaller, a clear hint is shown and the **original file is uploaded normally** — the upload never fails.
- A dropped video **appears in the list immediately** with a "Compressing video xx%" label and progress bar; it switches to upload progress once compression finishes, so there is no silent wait.
- **WebCodecs is used first for non-realtime encoding** (`VideoDecoder` / `VideoEncoder` decode and re-encode as fast as the CPU allows, with no waiting for playback; short clips usually finish in 1–3 seconds). Browsers without WebCodecs, or sources that are not H.264/AAC MP4, fall back to `MediaRecorder` realtime recording. No duration/size gate is imposed; only a safety timeout prevents hangs. AAC-LC audio samples are copied through without re-encoding.

### Backend: server-side transcoding (optional, for direct `/upload` API callers)

The frontend no longer sends the `videoCompress` parameter. The following capability is kept for scripts and sync tools calling the upload API directly. If you previously enabled `videoCompression.enabled` in the admin settings for the old frontend but have no ffmpeg or external service, set it back to `false` — browser-local compression does not need that switch:

| Deployment | Backend | Setup |
| --- | --- | --- |
| Docker / Node | Built-in ffmpeg + ffprobe | Set `VIDEO_COMPRESS_ENABLED=true` |
| Cloudflare Workers / Pages | External transcoding service | Set `VIDEO_COMPRESS_ENDPOINT` (POST raw video bytes, return compressed video bytes) |

| Variable | Default | Description |
| --- | --- | --- |
| `VIDEO_COMPRESS_ENABLED` | `false` | Master switch (applies only to direct API calls that send no URL parameter) |
| `VIDEO_COMPRESS_QUALITY` | `70` | Quality 0–100; higher means better quality and a larger file |
| `VIDEO_COMPRESS_TARGET_SIZE_MB` | `0` | Target size in MB; `0` uses quality only |
| `VIDEO_COMPRESS_MAX_INPUT_MB` | `100` | Input limit, returns HTTP 413 above it |
| `VIDEO_COMPRESS_FORMAT` | `mp4` | Output format: `mp4` or `webm` |
| `VIDEO_COMPRESS_ENDPOINT` / `VIDEO_COMPRESS_TOKEN` | empty | External service URL and bearer token |
| `VIDEO_COMPRESS_TIMEOUT_MS` | `600000` | Per-transcode timeout |

Per-upload overrides: `videoCompress`, `videoQuality`, `videoTargetSizeMB`, `videoMaxInputMB`, `videoFormat`.

Supported inputs: `mp4 / m4v / mov / webm / mkv / avi`. Unsupported formats return 415, oversized inputs 413, and transcoding failures/timeouts 502/504 — the uncompressed original is **never silently uploaded**. If the output is not smaller, the original is kept.

Server-side transcoding limitations: it needs the complete file, so only direct (non-chunked) uploads are supported, and Workers/Pages have a 100 MB request body limit. These do **not** affect browser-local compression — the locally compressed file goes through the normal upload path and large files can still use chunked upload.

### Live Photo mode

When **Live Photo upload** is selected, Upload Settings opens a **dedicated page** with two clearly separated, independent groups:

- **Cover Image Compression** — on by default (1 MB threshold, 0.8 MB target, WebP conversion off); turn it off to upload the cover as-is. All options are adjustable.
- **Embedded Video Compression** — on by default (rate 70%, target size 0, max edge 1280px); the MP4/MOV motion clip is re-encoded locally in the browser with `MediaRecorder`, so no server ffmpeg is needed. All options are adjustable.

These options only apply to Live Photo mode. They neither read nor modify the regular **File Preprocessing** settings; both modes compress video locally in the browser and need no server ffmpeg.

# 4. 🌱 Ecosystem

An open-source ecosystem grows through community support. Visit the [CloudFlare ImgBed Ecosystem](https://cfbed.sanyue.de/en/about/ecosystem.html) page to explore the following resources and more:

- **Plugin Extensions**: Browser extensions, integrations for Typecho, WordPress, and Obsidian, OpenList drivers, and more.
- **Companion Applications**: Desktop clients, bot tools, and more.
- **AI Agent Applications**: Official project skills and related tools.
- **Tutorials and Guides**: High-quality videos and articles from content creators.

Discover useful plugins, applications, and tutorials, or share your own work with the community. See the [Ecosystem Call for Contributions](https://github.com/MarSeventh/CloudFlare-ImgBed/discussions/606) for submission guidelines. We look forward to your participation!

# 5. 💝 Support & Sponsors

## ☕ Support the Project

Maintaining an open source project takes time and effort. If CloudFlare ImgBed has helped you, consider supporting its continued development.

<p align="center">
  <a href="https://afdian.com/a/marseventh"><img src="https://img.shields.io/badge/AFDIAN-946CE6?style=for-the-badge&logo=afdian&logoColor=white" height="36" alt="Support via Afdian"></a>
  &nbsp;&nbsp;
  <a href="readme/weixin-reward.png"><img src="https://img.shields.io/badge/WeChat_Pay-07C160?style=for-the-badge&logo=wechat&logoColor=white" height="36" alt="Support via WeChat Pay"></a>
</p>

## 💖 Sponsors

Thank you to every sponsor who supports this project! Your support helps sustain ongoing maintenance and drives the continued improvement of CloudFlare ImgBed.

[![Sponsors](https://afdian-sponsors.sanyue.de/image?columns=12)](https://afdian.com/a/marseventh)

# 6. 👥 Community

## 🧑‍💻 Contributors

Thank you to everyone who has contributed code, documentation, ideas, and feedback!

Read the [contribution guide](CONTRIBUTING.md) for repository selection, PR targets, coding conventions and validation requirements.

[![Contributors](https://contrib.rocks/image?repo=Marseventh/Cloudflare-ImgBed)](https://github.com/MarSeventh/CloudFlare-ImgBed/graphs/contributors)

## ⭐ Star History

**If you find the project useful, please consider giving it a Star ⭐. Thank you for your support!**

<a href="https://github.com/MarSeventh/CloudFlare-ImgBed">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=marseventh%2Fcloudflare-imgbed%2Cmarseventh/sanyue-imghub&amp;type=Date&amp;theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=marseventh%2Fcloudflare-imgbed%2Cmarseventh/sanyue-imghub&amp;type=Date" />
   <img alt="Star-History" src="https://api.star-history.com/svg?repos=marseventh%2Fcloudflare-imgbed%2Cmarseventh/sanyue-imghub&amp;type=Date" />
 </picture>
</a>

# 7. ⚖️ License & Related Projects

## 📄 License

> [!IMPORTANT]
> This project is licensed under the [MIT License](LICENSE). You may use, modify, and distribute it, provided that the original copyright and license notices are retained in all copies or substantial portions of the software.

## 🔗 Related Open Source Projects

- **Web frontend**: [MarSeventh/Sanyue-ImgHub](https://github.com/MarSeventh/Sanyue-ImgHub)
- **Desktop client**: [MarSeventh/satellite](https://github.com/MarSeventh/satellite)
- **Upstream project**: [cf-pages/Telegraph-Image](https://github.com/cf-pages/Telegraph-Image)

CloudFlare ImgBed evolved from Telegraph-Image. Thanks to its original authors and contributors.
