# Optional local preview at http://localhost:8765 (opening index.html directly also works).
param([int]$Port = 8765)
$root = [IO.Path]::GetFullPath((Split-Path -Parent $PSScriptRoot))
$types = @{ '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'; '.md' = 'text/plain; charset=utf-8' }
$listener = New-Object Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Grid Guide is running at http://localhost:$Port/  (Ctrl+C to stop)"
while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    try {
        $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
        if (-not $path) { $path = 'index.html' }
        $file = [IO.Path]::GetFullPath((Join-Path $root $path))
        $type = $types[[IO.Path]::GetExtension($file)]
        # Only serve the site's own file types from inside this folder
        if ($type -and $file.StartsWith($root + '\') -and [IO.File]::Exists($file)) {
            $bytes = [IO.File]::ReadAllBytes($file)
            $ctx.Response.ContentType = $type
            $ctx.Response.Headers.Add('Cache-Control', 'no-store')
            $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else { $ctx.Response.StatusCode = 404 }
    } catch { Write-Host $_ } finally { try { $ctx.Response.Close() } catch { } }
}
