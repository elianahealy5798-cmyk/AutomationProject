import { $,browser } from '@wdio/globals'


class MyCases{
    get createCase () {
        return $('button[data-testid="my-cases-create-case-button"]')
    }

    get textBox () {
        return $('input[data-testid="search-input"]')
    }

    get xButton () {
        return $('.fui-Input__contentAfter')
    }

    get caseLinks () {
        return $$('.fui-Link')
    }

    get caseNames () {
        return $$('.fui-Link .fui-Text')
    }

    get caseTitle () {
        return $(`.fui-Title2`)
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

    filters = ['r', '', ' ', '@']

    async getRowPositions(i) {
        return row[i - 1]
    }

    async back () {
        await browser.back();
    }
    
    async create () {
        await this.createCase.click()
    }

    async scroll () {
        await this.allGridRows[this.allGridRows - 1].scrollIntoView();
    }

    
    
    async clickCases(pass) {
        const rowCount = await this.allGridRows.length
        for (let i = 0; i < rowCount; i++) {
            const expectedName = (await this.caseNames[i].getText()).trim();
            const clickName = await this.caseLinks[i]
            await clickName.click();
            await pass(this.caseTitle, expectedName)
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

