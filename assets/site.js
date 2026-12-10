/* ------------------------------------------------------------------
   EDIT ME: paste your links between the quotes, then save.
   Anything left empty is simply not shown on the site.
------------------------------------------------------------------- */
const LINKS = {
  email: "arora.arhyan@gmail.com",
  linkedin: "https://www.linkedin.com/in/aroraaryan",
  github: "",     // e.g. "https://github.com/your-name"
  resume: ""      // e.g. "assets/resume.pdf" (put the file in the assets folder)
};

{
  const items = [
    ["email", LINKS.email && "mailto:" + LINKS.email, LINKS.email],
    ["linkedin", LINKS.linkedin, "LinkedIn"],
    ["github", LINKS.github, "GitHub"],
    ["resume", LINKS.resume, "Résumé"]
  ].filter(i => i[1]);
  for (const ul of document.querySelectorAll("[data-links]")) {
    ul.replaceChildren(...items.map(([, href, label]) => {
      const li = document.createElement("li"), a = document.createElement("a");
      a.href = href; a.textContent = label; li.append(a); return li;
    }));
  }
}
