 = Get-Content -Path "d:\bvritacm_v1\bvritacm\bvritacm\src\pages\HomePage.tsx" -Raw
 =  -split "
"
if ($linesArray.Length -eq 1) { $linesArray = $lines -split "
" }
$newLines = @()
for ($i = 0; $i -lt $linesArray.Length; $i++) {
    if ($i -eq 11) {
        $newLines += $linesArray[$i]
        $newLines += "import { EventGallery3D } from '../components/EventGallery3D';"
    } elseif ($i -ge 65 -and $i -le 408) {
        # skip
    } else {
        $newLines += $linesArray[$i]
    }
}
$newLines -join "
" | Set-Content -Path "d:\bvritacm_v1\bvritacm\bvritacm\src\pages\HomePage.tsx" -NoNewline -Encoding UTF8
