const mobileMenu = document.querySelector(".menu-toggle");
    const mobileNav = document.querySelector("#mobile-nav");

    if (mobileMenu && mobileNav) {
      mobileMenu.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("is-open");
        mobileMenu.setAttribute("aria-expanded", String(isOpen));
        mobileMenu.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.classList.remove("is-open");
          mobileMenu.setAttribute("aria-expanded", "false");
          mobileMenu.setAttribute("aria-label", "Open menu");
        });
      });
    }

    const flowContent = {
      choose: {
        label: "Template selected",
        title: "Local service site",
        copy: "A starter structure is locked in, but the user still adds their own business details before setup continues.",
        footnote: "Selected template stays selected when setup opens.",
        status: "Ready to shape"
      },
      shape: {
        label: "Details captured",
        title: "Offer, audience, proof",
        copy: "The setup flow turns plain answers into the sections a real visitor needs: services, credibility, location, and next step.",
        footnote: "The user can edit the direction before preview.",
        status: "Content mapped"
      },
      preview: {
        label: "Preview route",
        title: "Review before handoff",
        copy: "The preview gives the owner a concrete site to inspect before files are prepared for publishing elsewhere.",
        footnote: "Preview language avoids final-hosting claims.",
        status: "Preview ready"
      },
      handoff: {
        label: "Hosting handoff",
        title: "Files prepared",
        copy: "Daymark packages the page structure, styles, assets, and handoff notes so the user can choose their hosting path.",
        footnote: "You control where the site goes next.",
        status: "Handoff prepared"
      }
    };

    const flowButtons = document.querySelectorAll(".flow-step");
    const flowLabel = document.querySelector("#flow-label");
    const flowTitle = document.querySelector("#flow-title");
    const flowCopy = document.querySelector("#flow-copy");
    const flowFootnote = document.querySelector("#flow-footnote");
    const flowStatus = document.querySelector(".status-pill");

    flowButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.dataset.flow;
        const next = flowContent[key];
        if (!next) return;
        flowButtons.forEach((item) => item.setAttribute("aria-selected", String(item === button)));
        flowLabel.textContent = next.label;
        flowTitle.textContent = next.title;
        flowCopy.textContent = next.copy;
        flowFootnote.textContent = next.footnote;
        flowStatus.textContent = next.status;
      });
    });

    document.querySelectorAll(".template-card:not([aria-hidden='true'])").forEach((card) => {
      card.addEventListener("click", (event) => {
        if (event.target.closest("a")) return;
        document.querySelectorAll(".template-card").forEach((item) => item.classList.remove("is-selected"));
        card.classList.add("is-selected");
        document.querySelectorAll(".template-status").forEach((status) => {
          status.textContent = status.closest(".template-card") === card ? "Selected" : "Preview";
        });
      });
    });
