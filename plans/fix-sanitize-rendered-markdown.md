# Scripts in rendered Markdown run in the host application

Issue: #49

## Problem

The PDF summary is converted with `marked` and shown with `v-html`. `marked` keeps HTML from the source unchanged, so an event handler in it runs in the host application, with access to everything the application can reach. The summary is written by a model from the content of the PDF, so a prepared PDF can influence it.

Reproduced in Chromium with the built package: an image with an `onerror` attribute ran its script in the host page.

## Change

Clean the generated HTML with `dompurify`, as the related packages already do.

`renderMarkdown` in `src/vue` converts and cleans in one step, so a view cannot do one without the other. The tests render the real components and check their output.
