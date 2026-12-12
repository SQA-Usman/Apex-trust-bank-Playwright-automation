import { BasePage } from './1_BasePage';
import { CustomerSupportLocators } from '../locators/CustomerSupportLocators';
import { expect } from '@playwright/test'

export class CustomerSupportPage extends BasePage{
constructor(page){
    super(page)

    this.locators = CustomerSupportLocators
}

async customerSupportNavigation(){
    await this.page.locator(this.locators.customerSupportTab).click()
}

async createTicket(subject, category, descrption, attachment){
    await this.page.locator(this.locators.ticketSubject).fill(subject)
    await this.page.locator(this.locators.ticketCategory).selectOption({ label: category })
    await this.page.locator(this.locators.ticketDescription).fill(descrption)
    if (attachment) {
    await this.page.locator(this.locators.ticketFileUpload).setInputFiles(attachment)
    }
    await this.page.locator(this.locators.submitTicket).click()

}

async validateTicketCreation(){
    const successMessage = this.page.locator(this.locators.ticketsuccessMessage)
    await expect(successMessage, 'Ticket creation success message should be visible').toBeVisible()

    const messageText = await successMessage.innerText()
    const ticketId = messageText.match(/\bTCK-\d+\b/)?.[0]
    expect(ticketId, `Could not extract a ticket ID from success message: "${messageText}"`).toBeTruthy()

    return ticketId
}

async scrollToSupportHistory(){
    await this.page.locator(this.locators.supportHistoryTitle).scrollIntoViewIfNeeded()
}

getTicketRow(ticketId){
    return this.page.locator(this.locators.supportHistoryRows).filter({
        hasText: new RegExp(`Ref: ${ticketId}\\s\\|`)
    })
}

}
