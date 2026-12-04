# PanAI Desktop Layout

PanAI Desktop Layout 为 GNOME 顶栏和 Ubuntu Dock 提供预设布局。默认把时钟移到顶栏左侧，将彩色条置于屏幕中央，并把 Dock 放在屏幕左侧。已验证环境为 Ubuntu 26.04.1、GNOME Shell 50.1、Wayland 和 Ubuntu Dock 105。

[下载最新安装包和 SHA-256 校验文件](https://github.com/opengodai/PanAI-Desktop-Layout/releases/latest)

- 顶部时间靠左，显示日期、星期和秒；工作区指示器位于屏幕中央。
- 顶部中央为 **81×13px 彩色长条**，12 色、5 秒呼吸循环；点击显示彩色 `PanAI for Arch-GPT`，字母立即向左右散开淡出，无 2 秒停留。
- 左侧 Dock：按图标数量和可用空间自动缩放（15～52px，以 1px 步长自适应）、紧凑间距、垂直居中、透明底板，应用启动器位于底部。
- 九色启动器：默认 3×3 全彩图标、无描边；点击以原图标中心展开 231 个不同颜色的太极八卦彩点。全部彩点绘于单张画布，仅动画整体缩放和淡出。
- Windows 挂载卷可使用红、绿、蓝、黄四色图标。
- 安装包包含 GNOME 扩展、115 项 GSettings 设置、Dock 收藏预设、自定义图标和安装、激活及回退脚本。

## 一键安装

从上面的发布页下载同一版本的安装包和 `SHA256SUMS`，放在同一目录。以下使用 `v2026.12.4.1` 作为示例，以桌面登录用户运行。

```bash
sha256sum -c SHA256SUMS
tar -xzf PanAI-Desktop-Layout-v2026.12.4.1.tar.gz
cd PanAI-Desktop-Layout-v2026.12.4.1
./install.sh --check
./install.sh
```

如果从 Git 克隆仓库，在仓库根目录运行相同的两条 `install.sh` 命令。安装会备份当前设置，并应用 `config/desktop.json` 中的预设，包括 Dock 收藏列表和本项目管理的扩展启用状态。脚本以普通用户权限运行。

安装需要系统已提供 GNOME Shell 50、Ubuntu Dock，以及带 PyGObject/GIO 的 Python。脚本优先使用 `~/.venvs/ai/bin/python`；其他环境可通过 `PANAI_DESKTOP_LAYOUT_PYTHON` 指定解释器。

### 无需注销的即时生效

Dock 设置会即时更新。GNOME 对新建本地扩展的发现有限制，已导入的 JavaScript 也有会话缓存。安装器还会创建按源码 SHA-256 命名的本地模块快照，避免旧会话重新使用过期代码；因此安装脚本会输出一条基于实际仓库路径的命令，在 **Alt+F2 → `lg`** 中执行，随后按 Esc 即可应用顶部布局与动画。脚本不会开启 unsafe mode 或绕过 Shell 权限。

命令形式如下（用安装脚本输出的实际路径替换示例）：

```js
await import('file:///absolute/path/to/PanAI-Desktop-Layout/scripts/activate-live.js')
```

其他安装路径应使用安装脚本输出的命令。新登录的会话会自动加载已启用的扩展。

### 可选：Windows 四色图标

仅对明确指定的已挂载磁盘入口设置 GIO 图标元数据，不修改分区内文件：

```bash
./install.sh --windows-root /实际挂载路径/Windows
```

图标使用独立文件名以避开同名图标缓存。已创建的磁盘入口可能需要刷新；不必卸载磁盘。

## 一键回退

```bash
./restore.sh
```

或指定本用户备份目录：

```bash
./restore.sh ~/.local/state/PanAI-Desktop-Layout/backups/备份编号
```

备份保存在 `$XDG_STATE_HOME/PanAI-Desktop-Layout/backups`，默认路径为 `~/.local/state/PanAI-Desktop-Layout/backups`。回退恢复选定备份中的项目设置、文件和扩展启用状态。GNOME 会话已缓存的扩展代码会在下次登录时重新加载。

## 源码与验证

- `extension/`：完整自定义扩展，UUID 为 `panai-desktop-layout@opengodai.github.io`。
- `icons/`：九色点阵 SVG、全色 PNG 别名、Windows 四色 SVG 和图标主题。
- `config/`：顶部、Dock 的完整配置与已测运行环境。
- `scripts/`：安装/回退实现及无需注销的激活入口。
- `tests/`：布局、生命周期、动画清理和安装回退测试。

```bash
bash scripts/check.sh
```

依赖由系统 GNOME/Ubuntu Dock 和已安装应用提供；右侧托盘保持原有应用的原生行为。收藏中的应用仍需已安装，PanCapture 为独立项目。[验收边界](docs/VALIDATION.md)、[来源与依赖](docs/PROVENANCE.md)。

当前版本修复了 Dock 预览项销毁后的菜单引用，以及 Shell 退出时的彩条计时器清理。对 Ubuntu Dock 内部接口的兼容性以已验证的 GNOME Shell 50 和 Ubuntu Dock 105 为准。

## 开源许可证

本项目采用 **GNU General Public License v3.0 or later（GPL-3.0-or-later）**。可依许可证使用、修改和分发；分发修改版本时须遵守相应源码提供和许可证保留义务。完整条款见 [LICENSE](LICENSE)，版权及适用范围见 [COPYRIGHT](COPYRIGHT)。系统 GNOME、Ubuntu Dock、继承的图标主题及其他第三方组件继续遵循各自许可。
