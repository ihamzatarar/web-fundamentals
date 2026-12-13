[
  [ "Toyota", "Corolla", 2021, 5_800_000 ],
  [ "Toyota", "Yaris", 2020, 4_100_000 ],
  [ "Toyota", "Fortuner", 2022, 14_500_000 ],
  [ "Honda", "Civic", 2022, 8_200_000 ],
  [ "Honda", "City", 2019, 3_700_000 ],
  [ "Suzuki", "Alto", 2023, 2_900_000 ],
  [ "Suzuki", "Swift", 2021, 4_300_000 ],
  [ "Kia", "Sportage", 2023, 9_800_000 ],
  [ "Hyundai", "Tucson", 2022, 10_200_000 ],
  [ "Changan", "Alsvin", 2023, 4_600_000 ]
].each_with_index do |(make, model, year, price), index|
  Car.find_or_create_by!(vin: "VIN#{index.to_s.rjust(14, '0')}") do |car|
    car.make = make
    car.model = model
    car.year = year
    car.price = price
  end
end

[
  [ "Al-Habib Motors", "Karachi", "021-3456789", "sales@alhabib.example" ],
  [ "Lahore Auto Hub", "Lahore", "042-1234567", "info@lahoreauto.example" ],
  [ "Capital Cars", "Islamabad", "051-7654321", "hello@capitalcars.example" ],
  [ "Peshawar Wheels", "Peshawar", "091-2345678", "contact@pwheels.example" ],
  [ "Multan Motors", "Multan", "061-8765432", "sales@multanmotors.example" ]
].each do |name, city, phone, email|
  Dealer.find_or_create_by!(name: name) do |dealer|
    dealer.city = city
    dealer.phone = phone
    dealer.email = email
  end
end
