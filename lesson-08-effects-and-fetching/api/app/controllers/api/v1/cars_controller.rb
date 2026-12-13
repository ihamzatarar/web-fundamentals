class Api::V1::CarsController < ApplicationController
  def index
    cars = Car.order(:price)
    cars = cars.where(make: params[:make]) if params[:make].present?
    render json: cars
  end

  def show
    render json: Car.find(params[:id])
  end

  def create
    car = Car.new(car_params)
    if car.save
      render json: car, status: :created
    else
      render json: { errors: car.errors }, status: :unprocessable_entity
    end
  end

  def update
    car = Car.find(params[:id])
    if car.update(car_params)
      render json: car
    else
      render json: { errors: car.errors }, status: :unprocessable_entity
    end
  end

  private

  def car_params
    params.expect(car: [ :make, :model, :year, :price, :vin ])
  end
end
