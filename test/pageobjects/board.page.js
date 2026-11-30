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
        return $('div[data-testid="cases-board-card-"]')
    }

    get firstCase () {
        return $('.fui-Link')
    }

}

export default new BoardView();

