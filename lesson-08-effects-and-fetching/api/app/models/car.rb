class Car < ApplicationRecord
  validates :make, :model, presence: true
  validates :year, numericality: { only_integer: true, in: 1950..2026 }
  validates :price, numericality: { greater_than: 0 }
  validates :vin, presence: true, length: { is: 17 }, uniqueness: true
end
