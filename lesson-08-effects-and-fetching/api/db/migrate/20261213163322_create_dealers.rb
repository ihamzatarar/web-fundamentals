class CreateDealers < ActiveRecord::Migration[8.1]
  def change
    create_table :dealers do |t|
      t.string :name
      t.string :city
      t.string :phone
      t.string :email

      t.timestamps
    end
    add_index :dealers, :name, unique: true
  end
end
