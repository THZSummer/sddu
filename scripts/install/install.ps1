# SDDU 安装器 — 纯复制粘贴器（Windows / PowerShell 等价实现）
# 三分纪律（v6.3.0，ADR-035/036）：
#   能力层 = skills 根下 12 个平级 sddu* skill 目录 —— 删了重建（可再生）
#   .sddu-config/  用户配置 —— 绝不触碰，仅缺失时初始化
#   workspace/     用户产物 —— 绝不触碰，仅缺失时初始化
# 用法: .\install.ps1 <目标项目目录>
param(
    [Parameter(Mandatory=$true, Position=0)]
    [string]$Target
)

$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = Split-Path -Parent (Split-Path -Parent $ScriptDir)
$Template = Join-Path $RepoRoot "sddu-project-template"
$SkillsSrc = Join-Path $Template ".agents\skills"

if (-not (Test-Path (Join-Path $SkillsSrc "sddu"))) {
    Write-Error "[错误] 模板缺失：$SkillsSrc\sddu 不存在（请在 SDDU 仓库内运行本脚本）"
    exit 1
}

New-Item -ItemType Directory -Force -Path $Target | Out-Null

$SkillsDir = Join-Path $Target ".agents\skills"
$ConfigDir = Join-Path $Target ".sddu-config"
$WorkspaceDir = Join-Path $Target "workspace"

# ── 冲突防护：目标已存在非 SDDU 的 workspace/ ──
if (Test-Path $WorkspaceDir) {
    $hasSdduMark = (Test-Path (Join-Path $WorkspaceDir "specs-tree-root")) -or
                   (Test-Path (Join-Path $WorkspaceDir "docs-tree-root")) -or
                   (Test-Path (Join-Path $WorkspaceDir "ROADMAP.md"))
    $hasContent = (Get-ChildItem $WorkspaceDir -Force | Measure-Object).Count -gt 0
    if ($hasContent -and -not $hasSdduMark) {
        Write-Error "[冲突] $WorkspaceDir 已存在且非 SDDU 工作空间（未发现 specs-tree-root / docs-tree-root / ROADMAP.md 特征）。拒绝覆盖/合并。请先改名或迁移该目录后重试。"
        exit 1
    }
}

$Stamp = Get-Date -Format "yyyyMMddHHmmss"

# ── 旧布局迁移（v6.1/v6.2：.sddu/ 本体 + .sddu-config/modules/ 配置）──
$sdduDir = Join-Path $Target ".sddu"
if (Test-Path $sdduDir) {
    $backup = Join-Path $Target ".sddu-migration-backup-$Stamp"
    $kernelFile = Join-Path $sdduDir "sddu.md"
    if (Test-Path $kernelFile) {
        # v6.1/v6.2 布局
        Write-Host "[迁移] 检测到 v6.1/v6.2 布局（.sddu/），整体备份到 $backup"
        Copy-Item -Recurse $sdduDir $backup -ErrorAction Stop
    } else {
        # pre-v6 布局
        Write-Host "[迁移] 检测到旧布局，整体备份到 $backup"
        Copy-Item -Recurse $sdduDir $backup -ErrorAction Stop
        New-Item -ItemType Directory -Force -Path $WorkspaceDir | Out-Null
        $oldWorkspace = Join-Path $sdduDir "workspace"
        if (Test-Path $oldWorkspace) {
            Copy-Item -Recurse -Force (Join-Path $oldWorkspace "*") $WorkspaceDir
        } else {
            Copy-Item -Recurse -Force (Join-Path $backup "*") $WorkspaceDir
        }
        $movedConfig = Join-Path $WorkspaceDir ".sddu-config"
        if ((Test-Path $movedConfig) -and -not (Test-Path $ConfigDir)) {
            Move-Item $movedConfig $ConfigDir
        }
    }
    Remove-Item -Recurse -Force $sdduDir
}

# ── 配置镜像迁移（v6.2 → v6.3）──
$modulesDir = Join-Path $ConfigDir "modules"
if (Test-Path $modulesDir) {
    Write-Host "[迁移] .sddu-config/modules → .sddu-config/<skill>/（钩子内容无损保留）"
    Get-ChildItem $modulesDir -Directory | ForEach-Object {
        $name = $_.Name
        $dest = Join-Path $ConfigDir $name
        New-Item -ItemType Directory -Force -Path $dest | Out-Null
        foreach ($side in @("before", "after")) {
            $srcFile = Join-Path $_.FullName "$name-$side.md"
            $dstFile = Join-Path $dest "$side.md"
            if (Test-Path $srcFile) {
                if (-not (Test-Path $dstFile)) {
                    Copy-Item $srcFile $dstFile
                } else {
                    Copy-Item $srcFile "$dstFile.bak-$Stamp"
                }
            }
        }
        $contractsSrc = Join-Path $_.FullName "contracts"
        if ((Test-Path $contractsSrc) -and ((Get-ChildItem $contractsSrc -Force | Measure-Object).Count -gt 0)) {
            $contractsDst = Join-Path $dest "contracts"
            New-Item -ItemType Directory -Force -Path $contractsDst | Out-Null
            Copy-Item -Recurse -Force (Join-Path $contractsSrc "*") $contractsDst
        }
    }
    Remove-Item -Recurse -Force $modulesDir
}

# ── 能力层重建：仅 sddu* skill 目录（不动宿主其他 skill）──
New-Item -ItemType Directory -Force -Path $SkillsDir | Out-Null
Get-ChildItem $SkillsSrc -Directory -Filter "sddu*" | ForEach-Object {
    $dst = Join-Path $SkillsDir $_.Name
    if (Test-Path $dst) { Remove-Item -Recurse -Force $dst }
    Copy-Item -Recurse $_.FullName $dst
}

# ── 用户区：仅在缺失时初始化（既有内容绝不覆盖）──
if (-not (Test-Path $ConfigDir)) {
    Copy-Item -Recurse (Join-Path $Template ".sddu-config") $ConfigDir
}
if (-not (Test-Path $WorkspaceDir)) {
    Copy-Item -Recurse (Join-Path $Template "workspace") $WorkspaceDir
}

Write-Host "[完成] SDDU 已安装到 $Target"
Write-Host "  能力层:    $(Join-Path $SkillsDir 'sddu*')        (12 个平级 skill，可删可重建)"
Write-Host "  用户配置:  $(Join-Path $Target '.sddu-config\')    (绝不触碰)"
Write-Host "  工作空间:  $(Join-Path $Target 'workspace\')       (绝不触碰)"
Write-Host "  内核入口:  $(Join-Path $SkillsDir 'sddu\SKILL.md')"
