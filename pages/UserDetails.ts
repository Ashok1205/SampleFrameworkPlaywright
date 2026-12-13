import {Page, Locator} from '@playwright/test' ;

export class UserDetails{

readonly page :Page ;
readonly name : Locator ;
readonly email :Locator ;
readonly phone : Locator ;

constructor(page:Page){
    this.page = page ;
    this.name = page.locator('#name');
    this.email = page.locator('#email') ;
    this.phone = page.locator('#phone')
}

async navigateUrl(){
    await this.page.goto("https://testautomationpractice.blogspot.com/") ;
}
async credentials (){
   await this.name.fill("ashok");
   await this.email.fill("ashok@gmail.com") ;
   await this.phone.fill("6382546131");
}
}