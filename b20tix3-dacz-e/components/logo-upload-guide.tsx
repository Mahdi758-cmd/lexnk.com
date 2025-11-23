export function LogoUploadGuide() {
  return (
    <div className="rounded-lg border bg-card p-6 text-card-foreground">
      <h3 className="mb-4 text-lg font-semibold">How to Add Your Logo</h3>
      <div className="space-y-4 text-sm text-muted-foreground">
        <div>
          <p className="mb-2 font-medium text-foreground">Option 1: Direct File Replacement</p>
          <ol className="ml-4 list-decimal space-y-1">
            <li>
              Save your logo as <code className="rounded bg-muted px-1 py-0.5">public/logo.png</code>
            </li>
            <li>
              Update the image src in <code className="rounded bg-muted px-1 py-0.5">app/page.tsx</code>
            </li>
          </ol>
        </div>
        <div>
          <p className="mb-2 font-medium text-foreground">Option 2: Code Update</p>
          <ol className="ml-4 list-decimal space-y-1">
            <li>
              Open <code className="rounded bg-muted px-1 py-0.5">app/page.tsx</code>
            </li>
            <li>Find the logo placeholder section</li>
            <li>
              Replace the placeholder div with your image:
              <pre className="mt-2 rounded bg-muted p-2 text-xs">
                {`<img 
  src="/your-logo.png" 
  alt="NINKS Wear Logo"
  className="h-48 w-auto md:h-64"
/>`}
              </pre>
            </li>
          </ol>
        </div>
        <div className="rounded-md border border-primary/20 bg-primary/5 p-3">
          <p className="font-medium text-foreground">💡 Pro Tip</p>
          <p className="mt-1">For best results, use a transparent PNG or SVG file with dimensions around 800x400px.</p>
        </div>
      </div>
    </div>
  )
}
