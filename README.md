# Enterprise Properties Self-Service Portal

The portal is a responsive, static HTML/CSS/JavaScript page linked from the Properties Hub. It includes a terracotta header, full-width photo marquee, service information, contact details, and the Enterprise Group footer.

The marquee automatically rotates through `Modern Office Building Under Blue Skies (1).png`, `residential-house-process-building (1).png`, and `Modern White Building with Green Accents (1).png` from `assets/`. Subtle slide buttons let visitors choose an image directly. The slideshow pauses while hovered or focused and respects reduced-motion preferences. Update the slide image sources in `self-service.html` when choosing different photos.

The Enterprise Properties assistant is embedded as a floating iframe from its Azure Static Web Apps deployment. It loaded in the local `file://` preview during testing. Before publishing, verify that the chatbot host allows the final website origin in its framing policy; local success does not confirm that the production origin is approved.

## Preview

Open `index.html` and choose **Self Service Portal**, or open `self-service.html` directly. No build step or backend is required.

