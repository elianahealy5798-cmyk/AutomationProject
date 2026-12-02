import { $ } from '@wdio/globals'
import Page from './page.js';

class BoardView extends Page {
    get openCases () {
        return $('button[data-testid="vert-nav-cases"]'); // 
    } 

    get board () {
        return $('button[value="board"]')
    }

    get case () {
        return $('div[data-testid="cases-board-card-(urllink)"]')
    }

    get firstCase () {
        return $('.fui-Link')
    }

    get newColumn () {
        return $('div[data-testid="cases-board-column-New-New"]')
    }
    get activeColumn () {
        return $('div[data-testid="cases-board-column-Active-Active"]')
    }
    get completedColumn () {
        return $('div[data-testid="cases-board-column-Completed-Completed"]')
    }
    get closedColumn () {
        return $('div[data-testid="cases-board-column-Closed-Closed"]')
    }
    

    get anyColumn () {
        return $$(`(div[data-testid="cases-board"][children)`)
    }

    get caseLinks () {
        return $$('class^="fui-Link "')
    }

    get status () {
        return $('span" ^Status: " "%"')
    }

    //fui-Text only column titles

    async goToBoard() {
        await this.openCases.click();
        await this.board.click();
    }

}

export default new BoardView();

