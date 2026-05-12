import { productService } from '../../productos/services/productService'

export const alertService = {
  getProductosStockBajo: async (skip = 0, limit = 100) => {
    try {
      const data = await productService.getProductosStockBajo(skip, limit)
      return data
    } catch (err) {
      throw err
    }
  },
}
