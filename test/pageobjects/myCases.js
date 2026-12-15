import { $,browser } from '@wdio/globals'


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

    row = await this.allGridRows
    lastRow = this.row[this.row.length - 1]
    rowCount = await this.row.length
    filters = ['r', '', ' ', '@']

    async getRowPositions(position) {
        return row[position - 1]
    }

    
    async create () {
        await this.createCase.click()
    }
    

    async scroll () {
        await this.lastRow.scrollIntoView();
    }

    async clickCases () {
    for (let position = 1; position <= this.rowCount; position++) {
        const rowpos = await this.getRowPositions(position)
        await this.getRowPositions(position);
        await rowpos.doubleClick();

        await browser.back();
    }}
    
    async filter () {
        for (const filters of this.filters) {
            await this.xButton.click()
            
            await this.textBox.setValue(filters)

            const names = await $$(this.allGridRows).map(el => el.getText())
            return names.length > 0 && names.every(n => n.toLowerCase().includes(filters))
        }

    }

}


export default new MyCases();

