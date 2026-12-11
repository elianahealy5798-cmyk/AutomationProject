import { $ } from '@wdio/globals'


class MyCases{
    get createCase () {
        return $('button[data-testid="link-button-Create Case"]')
    }


    get textBox () {
        return $('input[data-testid="search-input"]')
    }


    get xButton () {
        return $('.fui-Input__contentAfter')
    }

    get caseLink () {
        return $$('.fui-Link')
    }

    get allGridRows() {
        return $$('.fui-DataGridBody.fui-TableBody > .fui-DataGridRow.fui-TableRow');
    }

    get allGridRowsText() {
        return $$('class^="fui-DataGridRow fui-TableRow  class^="fui-Text"');
    }

    get columnHeaders () {
        return $$('.fui-DataGridHeader [role="columnheader"]') 
    }

    async getRowPositions(position) {
        const rows = await this.allGridRows
        return rows[position - 1]
    }

    filters = ['r', '', ' ', '@']

}


export default new MyCases();

