# New Age Tape Generator

![New Age Tape Generator logo](assets/logo.png)

New Age Tape Generator is a random weighted probability music and album title/artist/cover art generator, music player, and visualizer that uses JavaScript (not AI!) to randomly combine hundreds of variables according to weighted rules and probabilities. In this way, it applies CSS styles and typographic variables to randomly selected artwork to create the album covers. All of the music and sound were created by me in Ableton Live, and artwork and photos are drawn from images I curated from a number of 1990s stock image CD-ROMs preserved at the Internet Archive. The various possibilities for combinations of words, layouts, fonts, effects, etc were written and designed by me. I used GitHub Copilot and Claude Code as coding assistants, especially with the JavaScript/Web Audio API stuff. 

## Features

- **Album covers.** Artwork chosen from about 200 curated images taken from 1990s stock-photo CD-ROMs. The images are laid out in one of several cover layouts (full bleed, square border, diamond, square bottom, portrait border) and finished with fonts, word bars, taglines, stickers, paper textures and a photocopy/Xerox effect.
- **Names and titles.** Artist names, album titles and taglines built from word lists in the New Age style.
- **Generative music.** Original loops (arp, bass, fx, melody and more) made in Ableton Live, layered and arranged live with the Web Audio API.
- **Tape-style effects chain.** Reverb, a warm lowpass filter, tape saturation, wow and flutter, tape hiss and a master limiter.
- **Song structure.** Each tape plays out in phases: layers come in, drop out and return, and the track fades at the end.
- **Auto Play Next mode.** Keeps generating new tapes one after another without stopping.
- **Visualizer.** Optional video visualizer in two styles, water and morph.
- **Download PNG.** Saves the cover as an image, with the Xerox, grain and vintage effects baked in.
- **Retro Mac interface.** Built on [system.css](https://github.com/sakofchit/system.css), with a menu bar, draggable windows, a FAQ and credits.

## Running locally

There's no build step. Serve the folder with any static file server:

```bash
npx live-server
# or
python3 -m http.server 8000
```

Then open the local URL in a browser. Serve the folder rather than opening `index.html` straight from disk, because audio loading needs HTTP.

> **iOS note:** If Silent Mode is on, iPhone mutes Web Audio. Turn the ringer on to hear the music.

## Project structure

```
index.html        Page markup, menus and dialog windows
script.js         Cover generation: word lists, layouts, artwork, stickers, PNG export, UI
audio.js          Audio engine: loop selection, Web Audio FX chain, song sequencing
style.css         Site and cover styles
system.css        Retro Mac UI framework (system.css)
assets/
  artwork/        Cover artwork (WebP)
  music-mp3/      Audio loops
  stickers/       Cover stickers
  textures/       Screen, multiply and Xerox paper textures
fonts/            Bundled retro UI fonts
icon/             UI icons
netlify.toml      Netlify deploy config (static publish, long-term asset caching)
```

## Deployment

The site is static and deploys to Netlify as is. `netlify.toml` publishes the repo root and sets long cache headers on `/assets/*`.

## Credits

Designed and developed by **Adam Waito**, who also composed and produced the music and sound design. Adam releases music as [Sparkling Water](http://sparklingwater.life).

The album artwork comes from archived stock-image CD-ROM collections on the [Internet Archive](https://archive.org/):

- [Free Digital Photo 100 – Minamo](https://archive.org/details/free-digital-photo-100-minamo-30) (TESMIC SYSTEMS, 1997)
- [HFS Photo Material – Wave 1](https://archive.org/details/hfs-photo-material-26) (1996)
- [Image Land – Tree Vol. 1](https://archive.org/details/image-land-tree-vol1) (1995)
- [Image Land – Twilight Vol. 1](https://archive.org/details/image-land-twilight-1) (1995)
- [Material Dictionary 150: CG Backgrounds](https://archive.org/details/MaterialDictionary150CGBackgroundsHumanTechnologies) (Human Technologies, 2005)
- [Material Dictionary 178: Eco Images](https://archive.org/details/MaterialDictionary178EcoImagesGreeneryWaterAir) (2006)
- [MIXA Image Library Vol. 1 – Sea and Sky](https://archive.org/details/mixa-1-sea-and-sky) (1994)
- [MIXA Image Library Vol. 51 – North Land](https://archive.org/details/mixa-51-north-land) (1998)
- [MIXA Image Library Vol. 52 – Design of Water](https://archive.org/details/mixa-52-design-of-water) (1999)
- [MIXA PRO – Images of Light](https://archive.org/details/mixa-pro-images-of-light) (1997)
- [Royalty Free 3D Computer Graphic Vol. 11](https://archive.org/details/KHN-3DGraphic11) (KHN Corporation Japan, 1997)
- [Wraptures Volume Two](https://archive.org/details/wraptures-volume-two-png) (Form and Function, 1993)

The UI framework is [system.css](https://github.com/sakofchit/system.css) by Sakun Acharige (MIT).

## Further listening

- [Sounds of the Dawn](https://www.youtube.com/@soundsofthedawn), a YouTube channel of New Age cassettes
- [A history of New Age music](https://www.perfectcircuit.com/signal/new-age-music-history) (Perfect Circuit)
- [Notes on New Age Music](https://newagemusic.guide/wp-content/uploads/2023/06/Notes-on-New-Age-Music-by-Steven-Halpern.pdf) by Steven Halpern (PDF)
- Numero Group's [Necessary New Age](https://numerogroup.com/collections/necessary-new-age) reissues

---

© Adam Waito 2026
