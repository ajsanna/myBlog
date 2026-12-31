const link = "inline-flex min-h-11 items-center underline";

export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-center gap-x-3 bg-sage px-6 py-8 text-base">
      <span>Say hello:</span>
      <a className={link} href="mailto:ajsanna@yahoo.com">ajsanna@yahoo.com</a>
      <a className={link} href="https://github.com/ajsanna">GitHub</a>
      <a className={link} href="https://www.linkedin.com/in/alexander-sanna">LinkedIn</a>
    </footer>
  );
}