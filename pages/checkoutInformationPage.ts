import { BasePage } from "./basePage";
import { people } from "../data/testData";

export class CheckoutInformationPage extends BasePage {
    async fillCheckoutInformation() {
        const randomIndex = Math.floor(Math.random() * people.length);
        const randomPerson = people[randomIndex];
        
        await this.page.locator('[data-test="firstName"]').fill(randomPerson.firstName);
        await this.page.locator('[data-test="lastName"]').fill(randomPerson.lastName);
        await this.page.locator('[data-test="postalCode"]').fill(randomPerson.postalCode);
        await this.page.locator('[data-test="continue"]').click();
    }
}