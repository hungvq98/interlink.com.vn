export default function CollapseModule() {
  const initCollapse = () => {
    const clBlock = document.querySelectorAll(".collapse-block");
    if (!clBlock || clBlock.length === 0) return;

    clBlock.forEach((block) => {
      const clBody = block.querySelectorAll(".collapse-body");
      const clItems = block.querySelectorAll(".collapse-item");

      if (clBody.length) {
        $(clBody[0]).slideDown();
        clBody[0].parentElement.classList.add("active");
      }

      if (clItems.length) {
        clItems.forEach((it) => {
          if (it.classList.contains("active")) {
            const body = it.querySelector(".collapse-body");
            if (body) $(body).slideDown();
          }
        });
      }

      const heads = block.querySelectorAll(".collapse-head");
      heads.forEach((head) => {
        head.addEventListener("click", () => {
          clBody.forEach((b) => $(b).slideUp());
          clItems.forEach((ci) => ci.classList.remove("active"));

          const body = head.parentElement.querySelector(".collapse-body");
          if (!body) return;

          const isHidden =
            getComputedStyle(body).display === "none" ||
            body.style.display === "";
          if (isHidden) {
            $(body).slideDown();
            head.parentElement.classList.add("active");
          } else {
            $(body).slideUp();
            head.parentElement.classList.remove("active");
          }
        });
      });
    });
  };

  initCollapse();

  document.addEventListener(
    "mona-post-ajax-loaded",
    function (event) {
      initCollapse();
    },
    false
  );
}
