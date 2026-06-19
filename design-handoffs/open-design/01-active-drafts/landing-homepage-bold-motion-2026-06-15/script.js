(function () {
      var replay = document.getElementById('replayHero');
      var scene = document.querySelector('.hero-scene');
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
          text: 'The homepage can show site creation as a simple guided path, not a technical setup process. That helps beginners trust the product faster.',
          note: 'Suggested homepage feeling: polished, confident, and easy to begin.',
          status: 'Ready to shape'
        },
        shape: {
          label: 'Step 02',
          title: 'Make it feel like their business.',
          text: 'The visual story should show that users can change copy, sections, style, and layout without becoming web developers first.',
          note: 'Keep this broad on the homepage; save detailed controls for the editor screen.',
          status: 'Customizing'
        },
        preview: {
          label: 'Step 03',
          title: 'Preview the export-ready version.',
          text: 'A clear preview step gives the product a safety net: customers can review what they are taking to their host before any handoff.',
          note: 'Use preview language, not hosted-on-Daymark language.',
          status: 'Preview ready'
        },
        export: {
          label: 'Step 04',
          title: 'Prepare the hosting handoff.',
          text: 'The final homepage message should make ownership feel like a benefit: Daymark prepares the handoff, and the customer controls where the site goes.',
          note: 'Treat full export-code generation as future-facing unless Move 3 is paired with this review.',
          status: 'Handoff prepared'
        }
      };

      if (replay && scene) {
        replay.addEventListener('click', function () {
          scene.classList.remove('is-replaying');
          void scene.offsetWidth;
          scene.classList.add('is-replaying');
          window.setTimeout(function () {
            scene.classList.remove('is-replaying');
          }, 80);
        });
      }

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

