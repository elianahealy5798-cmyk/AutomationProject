import { $ } from '@wdio/globals'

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

    get columns () {
        return $$('div[data-testid^="cases-board-column-"]')
    }


    getCaseLinks(column) {
        return column.$$('button.fui-Link');
}

    get status () {
        return $('span*=Status:')
    }

    get caseCards () {
        return $$(`div[data-testid^="cases-board-card"]`)
    }

    get toastPopup () {
        return $(`.fui-Toast`)
    }

    get toastText () {
        return $(`[.fui-ToastBody]`)
    }

    //<div id="toast-bodyrc8" class="fui-ToastBody r1u44l4o">Case - Tom - has been updated.</div>

    async goToBoard() {
        await this.openCases.click();
        await this.board.click();
    }

}

export default new BoardView();

