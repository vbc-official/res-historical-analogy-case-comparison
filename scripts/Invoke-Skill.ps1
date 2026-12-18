<#
.SYNOPSIS
PowerShell runner for standalone skill repository res-historical-analogy-case-comparison.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/res-historical-analogy-case-comparison'
)

$ErrorActionPreference = 'Stop'
$SkillId = '472'
$SkillSlug = 'res-historical-analogy-case-comparison'
$RepoUrl = 'https://github.com/vbc-official/res-historical-analogy-case-comparison.git'

$RequiredInputs = @(
    @{ Field = 'Focal Situation or Bet'; Detail = 'The current project, market, or strategic scenario being analyzed.' },
    @{ Field = 'Candidate Analogies or Reference Class'; Detail = 'Proposed historical comparisons or the broader category of similar initiatives.' },
    @{ Field = 'Target Outcome Variable'; Detail = 'What you are forecasting (e.g., time to profitability, adoption rate, regulatory outcome, cost overrun).' },
    @{ Field = 'Key Context Variables'; Detail = 'Macro environment, technology maturity, competitive intensity, and capital availability.' }
)
$Checklist = @(
    'Defined reference class including both successes and failures.',
    'Outside-view base-rate summary (median, range, failure rate).',
    'Structural similarity and disanalogy comparison matrix.',
    'Calibrated forecast with early trajectory indicators.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Structured Base-Rate Case Comparison Without False Analogies'
            Category = 'Research, Learning & Critical Thinking'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
