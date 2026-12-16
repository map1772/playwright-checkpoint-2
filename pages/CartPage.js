export class CartPage {
  constructor(page) {
    this.page = page;
  }

  getProductRow(name) {
    return this.page
      .locator('tr, li, div')
      .filter({ has: this.page.getByText(name, { exact: true }) })
      .filter({ has: this.page.getByRole('button', { name: 'Delete' }) })
      .last();
  }

  async addProduct(name) {
    // BEGIN
    await this.page
      .getByRole('link')
      .filter({ has: this.page.getByText(name, { exact: true }) })
      .click();

    await this.page.waitForURL((url) => url.pathname !== '/');
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
    // END
  }

  async open() {
    // BEGIN
    await this.page.getByRole('link', { name: /^Cart/i }).click();
    // END
  }

  async removeProduct(name) {
    // BEGIN
    const row = this.getProductRow(name);
    await row.getByRole('button', { name: 'Delete' }).click();
    // END
  }

  async clear() {
    // BEGIN
    await this.page.getByRole('button', { name: 'Clear cart' }).click();
    // END
  }
}
