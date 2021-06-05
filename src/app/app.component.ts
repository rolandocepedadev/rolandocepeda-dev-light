import { AfterViewInit, ChangeDetectorRef, Component, ViewChild } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit {
  title = 'rolandocepedadev';
  whoAmI = '';
  constructor(private cdr: ChangeDetectorRef) {
  }

  ngAfterViewInit() {
    this.animateWhoAmI();
  }


  animateWhoAmI() {
    document.addEventListener('DOMContentLoaded', (event) => {
      // array with texts to type in typewriter
      var dataText = ['Software Engineer.', 'DevOps Engineer.', 'Keyboard Enthusiast.'];

      let animateText = () => dataText.forEach((text, index) => {
        setTimeout(() => {
          this.whoAmI = '';
          text.split('').forEach((c, j) => {
            return setTimeout(() => {
              this.whoAmI = this.whoAmI + c;
              if (j === text.length - 1) {
                setTimeout(() => {
                  let returnTitle = this.whoAmI.split('');
                  return text.split('').forEach((c, j) => {
                    return setTimeout(() => {
                      returnTitle.pop();
                      this.whoAmI = returnTitle.join('');
                      if (index === dataText.length - 1 && j === text.length - 1) {
                        setTimeout(() => {
                          animateText();
                        }, 1000);
                      }
                    }, j * 150);
                  });
                }, 1000)
              }
            }, j * 150);
          });
        }, index * 8000);
      });

      animateText();

    });
  }
}
