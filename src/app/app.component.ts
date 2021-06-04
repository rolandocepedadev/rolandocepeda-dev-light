import { AfterViewInit, ChangeDetectorRef, Component, ViewChild } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit {
  title = 'rolandocepedadev';
  whoAmI = 'Software Engineer';
  @ViewChild('whoami') test;
  constructor(private cdr: ChangeDetectorRef) {
  }

  ngAfterViewInit() {
    this.animateWhoAmI();
  }


  animateWhoAmI() {
    document.addEventListener('DOMContentLoaded', (event) => {
      // array with texts to type in typewriter
      var dataText = ['Software Engineer.', 'DevOps Engineer.', 'Keyboard Enthusiast.'];

      // type one text in the typwriter
      // keeps calling itself until the text is finished
      const typeWriter = (text, i, fnCallback) => {
        // check if text isn't finished yet
        if (i < (text.length)) {
          // add next character to h1
          this.whoAmI = text.substring(0, i + 1);
          // this.cdr.detectChanges()
          // wait for a while and call this function again for next character
          setTimeout(() => {
            typeWriter(text, i + 1, fnCallback)
          }, 200);
        }
        // text finished, call callback if there is a callback function
        else if (typeof fnCallback == 'function') {
          // call callback after timeout
          setTimeout(fnCallback, 900);
        }
      }
      // start a typewriter animation for a text in the dataText array
      const StartTextAnimation = (i) => {
        if (typeof dataText[i] == 'undefined') {
          setTimeout(() => {
            StartTextAnimation(0);
          }, 1000);
        }
        // check if dataText[i] exists
        if (i < dataText[i]?.length) {
          // text exists! start typewriter animation
          typeWriter(dataText[i], 0, function () {
            // after callback (and whole text has been animated), start next text
            StartTextAnimation(i + 1);
          });
        }
      }
      // start the text animation
      StartTextAnimation(0);
    });
  }
}
