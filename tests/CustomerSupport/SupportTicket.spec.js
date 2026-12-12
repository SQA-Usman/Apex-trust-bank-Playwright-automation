import { expect, test } from '../../fixtures/authFixture.js';
import { CustomerSupportPage } from "../../pages/CustomerSupportPage.js";
import { supportTicketData } from "../../testdata/supportTicket.js";
import path from 'node:path';
import fs from 'node:fs';
import { error } from 'node:console';

test.describe('Support Ticket Flow', () => {
    for(const category of supportTicketData.categories){
    test(`should create support ticket with ${category}`, async({authenticatedPage}) => {
        const customerSupport = new CustomerSupportPage(authenticatedPage)
       
        // Resolve and verify attachment path

        const attachmentPath = path.resolve(process.cwd(), supportTicketData.filePath)

        if (!fs.existsSync(attachmentPath)){
            throw new Error(`Attachment file not found: ${attachmentPath}`)
        }

        const attachmentName = path.basename(attachmentPath);

        await customerSupport.customerSupportNavigation()

        await customerSupport.createTicket(
            supportTicketData.subject,
            category,
            supportTicketData.description,
            attachmentPath
        )

        const ticketId = await customerSupport.validateTicketCreation()
        await customerSupport.scrollToSupportHistory()

        const ticketRow = customerSupport.getTicketRow(ticketId)
        await expect(ticketRow, `Support History should contain the newly created ticket ${ticketId}`).toBeVisible()
        await expect(ticketRow.locator('strong'), 'Ticket subject should match the submitted subject').toHaveText(supportTicketData.subject)
        await expect(ticketRow, 'Ticket ID should match the ID from the success message').toContainText(`Ref: ${ticketId}`)
        await expect(ticketRow, 'Ticket category should match the selected category').toContainText(`Category: ${category}`)
        await expect(
            ticketRow.getByText(`Attachment: ${attachmentName}`, { exact: true }),
            'The uploaded attachment filename should appear on the matching ticket record'
        ).toBeVisible()
        
    })
}
})
