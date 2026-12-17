import { browser,$ } from '@wdio/globals'

class BoardView {
    get openCases () {
        return $('button[data-testid="vert-nav-cases"]'); // 
    } 

    get board () {
        return $('button[value="board"]')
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
    
    caseParts = ['column-', 'card']

    boardPart(caseParts) {
        return $$(`div[data-testid^="cases-board-${caseParts}"]`)
    }

    getCaseLinks(column) {
        return column.$$('button.fui-Link');
    }

    async goToBoard() {
        await this.openCases.click();
        await this.board.click();
    }
    
    async statusCheck(pass) {
        const columns = await this.boardPart(this.caseParts[0])
            for (const eachColumn of columns) {
                const name = await eachColumn.getAttribute('aria-label');
                const links = await this.getCaseLinks(eachColumn);
                const statusName = name.replace(' cases', '');
        
                for (const link of links) {
                    await link.click();
                    await pass(name, statusName)
                    await browser.back();
                    await this.board.click()
            }}
    }

    async dragLastCheck(pass) {
        const cardsElem = await this.boardPart(this.caseParts[1]).getElements()
        const columnsElem = await this.boardPart(this.caseParts[0]).getElements()
        const lastColumn = await columnsElem[columnsElem.length - 1]
        await cardsElem[0].dragAndDrop(lastColumn)
        await this.toastPopup.waitForDisplayed({ timeout: 15000 }).catch(() => browser.refresh());
        await this.board.click()
        const lastName = await lastColumn.getAttribute('aria-label');
        const lastLink = await this.getCaseLinks(lastColumn).getElements();
        const laststatusName = await lastName.replace(' cases', '');
        await lastLink[lastLink.length - 1].click();
        await pass(this.status, laststatusName)
    }

}

export default new BoardView();

