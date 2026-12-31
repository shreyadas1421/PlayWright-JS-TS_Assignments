
class eventdetailpage
{
    constructor(page)
    {
        this.page = page;
        this.addticket = this.page.getByRole('button', {name:'+'});
        this.fullname = this.page.getByPlaceholder('Your full name');
        this.email = this.page.getByPlaceholder('you@email.com');
        this.phone = this.page.getByTestId('phone');
        this.total = this.page.getByText('Total',{exact: true});
        this.confirmbooking = this.page.getByRole('button',{name: 'Confirm Booking'});
        this.confirmcard = this.page.getByRole('heading', {name: 'Booking Confirmed! 🎉'});
    
    }
}