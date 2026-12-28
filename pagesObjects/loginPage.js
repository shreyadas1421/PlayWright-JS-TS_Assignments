class loginpage 
{
    constructor(page)
    {
        this.page = page;
        this.emailInput = page.getByPlaceholder('you@email.com');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', { name: 'Sign in' });
        this.header = page.getByRole('heading',  { level: 1 });
        this.emailvalidation = page.getByTestId('user-email-display');
        this.logoutbutton = page.getByRole('button',{name: 'Logout'});
        this.erroremailmsg = page.getByText('Enter a valid email');
        this.errorpasswordmsg = page.getByText('Password must be at least 6 characters');
        this.errorpopup= page.getByText ("Invalid email or password");


    }

    async openeventhub()
    {
        await this.page.goto('/login');
    }

     async openeventhubwithdifferenturl()
    {
        await this.page.goto('/bookings');
    }

    async logintoeventhub(email, password)
    {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async logindataclear()
    {
        await this.emailInput.clear();
        await this.passwordInput.clear();
    }
}
module.exports = { loginpage };