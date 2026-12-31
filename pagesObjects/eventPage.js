class eventpage{

    constructor(page)
    {
        this.page= page;
        this.events= page.getByTestId('nav-events');
        this.search= page.getByPlaceholder('Search events, venues…');
        this.category= page.getByRole('combobox').filter({ hasText: 'All Categories' });
        this.cities= page.getByRole('combobox').filter({ hasText: 'All Cities' });
        this.eventCards = page.getByTestId('event-card');
        this.booknow= this.eventCards.getByTestId('book-now-btn');
        this.resetFilter = page.getByRole('button',{name: 'Clear filters'});
       
        
       

    }

    async searchwithText(searchText)
    {
        await this.events.click();
        await this.search.fill(searchText);

    }

    async searchwithCategory(Filtercatagory)
    {
        await this.events.click();
        await this.category.selectOption(Filtercatagory);

    }
    async searchwithCity(city)
    {
        await this.events.click();
        await this.cities.selectOption(city);

    }
    
    async searchEvent(searchText,Filtercatagory,city,expectedTittle)
    {
        await this.events.click();
        await this.search.fill(searchText);
        await this.category.selectOption(Filtercatagory);
        await this.cities.selectOption(city);
        const card= await this.eventCards.filter({hasText: expectedTittle});
        const price = await this.page.getByText('$1,500').innerText();
        
        return {card,price};


    }

    async bookNow(card)
    {
        await card.getByTestId('book-now-btn').click();
        await this.page.waitForURL(/\/events\//);
        const currenturl = this.page.url();
        const cardTitle = this.page.getByRole('heading',{ level: 1 });
        const price1 = this.page.getByText('per ticket', { exact: true }).locator('xpath=preceding-sibling::div[1]/span')

        return {currenturl,cardTitle,price1};

    }

}
module.exports = { eventpage };