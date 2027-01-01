# 🎆 Happy New Year 2027

A single-page New Year greeting website. Tap the firecracker to burst it with sound, then the text fades in.

## Features

- **Your name in sparks:** type a name and hundreds of sparks fly into its letters; move a finger or mouse through them to scatter them
- **Draw a firework:** turn on drawing, trace any shape in the sky, lift your finger and it explodes
- **Grand Show:** a countdown, HAPPY NEW YEAR 2027 in sparks, heart and star fireworks, rising lanterns and a finale with your name
- **Music:** a soft original tune made in the browser, off until you turn it on
- **Photo card:** add your photo to the greeting card; it stays on your device
- **Entry blast:** firecrackers, confetti and screen shake, followed by the page text about 2 seconds later
- **Replay:** tap the button at the bottom right to blast again
- **Fireworks:** tap the night sky to launch more
- **Sky lanterns:** write a wish and release it into the sky
- **Greeting card:** add names, choose a message and copy it
- **365 days:** shows how far 2027 has gone, using Dhaka time
- **Resolutions:** add, tick off and delete goals, saved in your browser

## Run it

Open `index.html` in any modern browser. There is nothing to install or build.

## Host it on GitHub Pages

1. Create a repository and upload `index.html` and `README.md`.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site link appears on the same page after a short while.

## Built with

HTML, CSS and JavaScript (Canvas and Web Audio API). Fonts are Fraunces and Inter from Google Fonts.

## Customise

| What to change | Where in `index.html` |
| --- | --- |
| Colours | `:root` variables at the top of `<style>` |
| Greeting messages | `msgs` array |
| Delay before the text appears | `2200` (milliseconds), near the end of the script |
| Blast positions and size | `shots` array |

## Notes

- Browsers block automatic sound, so the page waits for one tap on the firecracker.
- With "reduce motion" turned on, the blast is smaller and the text appears right after the tap.
- Resolutions are stored only on your own device.
