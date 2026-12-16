import { browser,$ } from '@wdio/globals'

class BoardView {
    get openCases () {
        return $('button[data-testid="vert-nav-cases"]'); // 
    } 

    get board () {
        return $('button[value="board"]')
    }

    get case () {
        return $('div[data-testid^="cases-board-card-"]')
    }

    get caseLinks () {
        return $$('button.fui-Link')
    }
    
    get mainBoard () {
        return $(`div[data-testid="cases-board"]`)
    }

    get status () {
        return $('span*=Status:')
    }

    get toastPopup () {
        return $(`.fui-Toast`)
    }

    get toastText () {
        return $(`[.fui-ToastBody]`)
    }
    
    caseParts = ['cases-board-column-', 'cases-board-card']

    boardPart(caseParts) {
        return $$(`div[data-testid^="${caseParts}"]`)
    }

    getCaseLinks(column) {
        return column.this.caseLinks;
    }

    async goToBoard() {
        await this.openCases.click();
        await this.board.click();
    }


    
    
    async statusCheck () {
        const columns = await this.boardPart(this.caseParts[0])
            for (const eachColumn of columns) {
                const name = await eachColumn.getAttribute('aria-label');
                const links = await this.getCaseLinks(eachColumn);
                const statusName = name.replace(' cases', '');
        
                for (const link of links) {
                    await link.click();
                    await expect(this.status).toHaveText(statusName, { containing: true });
                    await browser.back();
                    await this.board.click()
            }}
    }

      

    async dragLastCheck () {
        const cardsElem = await this.boardPart(this.caseParts[1]).getElements()
        const columnsElem = await this.boardPart(this.caseParts[0]).getElements()
        const lastColumn = await columnsElem[columnsElem.length - 1]
        const lastName = await lastColumn.getAttribute('aria-label');
        const lastLink = await this.getCaseLinks(lastColumn).getElements();
        const laststatusName = await lastName.replace(' cases', '');
        await this.cardsElem[0].dragAndDrop(this.lastColumn)
        await this.toastPopup.waitForDisplayed({ timeout: 15000 }).catch(() => browser.refresh());
        await this.board.click()
        await this.toastPopup.waitForDisplayed({ timeout: 5000 })
        await this.lastLink[this.lastLink.length - 1].click();
    }

}

export default new BoardView();

