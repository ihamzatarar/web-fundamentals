class Dealer < ApplicationRecord
  validates :name, presence: true, uniqueness: true
  validates :city, :phone, presence: true
  validates :email, format: { with: URI::MailTo::EMAIL_REGEXP }
end
