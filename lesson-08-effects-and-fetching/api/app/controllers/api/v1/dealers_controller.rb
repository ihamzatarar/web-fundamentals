class Api::V1::DealersController < ApplicationController
  def index
    render json: Dealer.order(:name)
  end

  def show
    render json: Dealer.find(params[:id])
  end

  def update
    dealer = Dealer.find(params[:id])
    if dealer.update(dealer_params)
      render json: dealer
    else
      render json: { errors: dealer.errors }, status: :unprocessable_entity
    end
  end

  def destroy
    Dealer.find(params[:id]).destroy!
    head :no_content
  end

  private

  def dealer_params
    params.expect(dealer: [ :name, :city, :phone, :email ])
  end
end
