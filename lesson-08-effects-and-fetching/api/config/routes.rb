Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      resources :cars, only: [ :index, :show, :create, :update ]
      resources :dealers, only: [ :index, :show, :update, :destroy ]
    end
  end
end
