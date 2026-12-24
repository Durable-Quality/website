function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl border-x px-6 md:px-10">
        <p className="py-6 font-mono text-sm text-muted-foreground">
          © {new Date().getFullYear()} Durable Quality
        </p>
      </div>
    </footer>
  )
}

export { SiteFooter }
