(function () {
      var menuToggle = document.querySelector('.menu-toggle');
      var mobileNav = document.getElementById('mobileNav');

      if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', function () {
          var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
          menuToggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
          menuToggle.classList.toggle('is-open', !isOpen);
          mobileNav.classList.toggle('is-open', !isOpen);
        });

        Array.prototype.forEach.call(mobileNav.querySelectorAll('a'), function (link) {
          link.addEventListener('click', function () {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.classList.remove('is-open');
            mobileNav.classList.remove('is-open');
          });
        });
      }

      var steps = Array.prototype.slice.call(document.querySelectorAll('.flow-step'));
      var previewLabel = document.getElementById('previewLabel');
      var previewTitle = document.getElementById('previewTitle');
      var previewText = document.getElementById('previewText');
      var previewNote = document.getElementById('previewNote');
      var previewStatus = document.getElementById('previewStatus');

      var stepCopy = {
        start: {
          label: 'Step 01',
          title: 'Start with the right shape.',
          text: 'Site creation is a simple guided path, not a technical setup process. That helps beginners trust the product faster.',
          note: 'Suggested homepage feeling: polished, confident, and easy to begin.',
          status: 'Ready to shape'
        },
        shape: {
          label: 'Step 02',
          title: 'Make it feel like their business.',
          text: 'Change copy, sections, style, and layout without becoming a web developer first.',
          note: 'Keep this broad on the homepage; detailed controls live in the editor.',
          status: 'Customizing'
        },
        preview: {
          label: 'Step 03',
          title: 'Preview the export-ready version.',
          text: 'A clear preview step gives a safety net: review what you are taking to your host before any handoff.',
          note: 'Use preview language, not hosted-on-Daymark language.',
          status: 'Preview ready'
        },
        handoff: {
          label: 'Step 04',
          title: 'Prepare the hosting handoff.',
          text: 'Ownership is the benefit: Daymark prepares the handoff, and you control where the site goes next.',
          note: 'Export-ready language is honest today; automated export packages are future-facing.',
          status: 'Handoff prepared'
        }
      };

      steps.forEach(function (step) {
        step.addEventListener('click', function () {
          var key = step.getAttribute('data-step');
          var copy = stepCopy[key];
          if (!copy) return;
          steps.forEach(function (item) {
            item.setAttribute('aria-selected', item === step ? 'true' : 'false');
          });
          previewLabel.textContent = copy.label;
          previewTitle.textContent = copy.title;
          previewText.textContent = copy.text;
          previewNote.textContent = copy.note;
          previewStatus.textContent = copy.status;
        });
      });
    })();
