# Tournament UWM WMII Site
This is code for tournaments organized by WMII RWSS.
Full app you can check on: https://turniej.web.app/

Author: Tymoteusz Huszcza

## Tech
Project made with:
 - `@agnular/cli (19.2.5)` - https://angular.dev/
 - `@angular/material (19.2.9)` - https://material.angular.io/
 - `@angular/fire (19.1.0)` - https://github.com/angular/angularfire
 - `@emailjs (4.4.1)` - https://www.emailjs.com/
 - `ngx-carousel-ease (0.1.5)` - https://github.com/GreenFlag31/carousel-library

## Installation
For installation you need to have `Node.js CLI` and `Firebase CLI` installed on your local device.
You need to configure environment.ts and .firebaserc to make it fully functional. Without it, site will not work.

To run project, first type `npm i` in your cmd in project directory, then run `ng serve`.

To deploy project, run `ng build`, then after completing it, run `firebase deploy` or `firebase deploy --only hosting` (if only hosting)
