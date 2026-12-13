class CreateCars < ActiveRecord::Migration[8.1]
  def change
    create_table :cars do |t|
      t.string :make
      t.string :model
      t.integer :year
      t.integer :price
      t.string :vin

      t.timestamps
    end
    add_index :cars, :vin, unique: true
  end
end
