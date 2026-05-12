export const isValidQuantity = (quantity) => {
  return Number.isInteger(quantity) && quantity > 0
}

export const canRemoveStock = (currentStock, quantityToRemove) => {
  return currentStock >= quantityToRemove
}

export const isStockCritical = (stock, stockMinimo) => {
  return stock < stockMinimo
}

export const isStockWarning = (stock, stockMinimo) => {
  const warningThreshold = stockMinimo * 1.5
  return stock >= stockMinimo && stock <= warningThreshold
}
