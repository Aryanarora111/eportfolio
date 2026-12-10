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

  // Figure 1: pause button
  const pause = document.getElementById("pause"), scene = document.getElementById("scene");
  if (pause) {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) pause.hidden = true;
    pause.addEventListener("click", () => {
      const still = scene.classList.toggle("still");
      pause.textContent = still ? "Play animation" : "Pause animation";
    });
  }

  // Figure 4: highlight one option at a time
  const opts = document.querySelectorAll('input[name="option"]');
  const show = () => {
    const on = document.querySelector('input[name="option"]:checked').value;
    for (const el of document.querySelectorAll("[data-opt]")) el.classList.toggle("dim", el.dataset.opt !== on);
  };
  opts.forEach(o => o.addEventListener("change", show));
  if (opts.length) show();
}
