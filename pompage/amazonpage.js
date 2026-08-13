export class amazonpage{
    constructor(page)
    {
        this.emailField=page.locator('//*[@id="ap_email_login"]');
      
    }
    async setvalues(username){
        await this.emailField.fill(username);
    }
 
    }
