import SkeletonImage from "../../Components/SkeletonImage";
import React, { useContext, useState } from "react";
import { AuthContext } from "../../AuthProvider/AuthProvider";
import { Elements } from "@stripe/react-stripe-js";
import {loadStripe} from '@stripe/stripe-js';

import CheckoutForm from "../../Components/CheckoutForm/CheckoutForm";

const stripePromise = loadStripe(import.meta.env.VITE_STRIP_KEY);

const My_Profile = () => {
  const { user } = useContext(AuthContext);
  const [showModal, setShowModal] = useState(false);
  const [verify ,setVerify] = useState(false)

  const isSubscribed = user?.isSubscribed || false;
  const subscriptionAmount = 10 


   
  const handleSubscribe = () => {
  

    setShowModal(true);
  };

  return (
    <div className="max-w-4xl">
      

      {/* Profile Content */}
      <section>
        <div>
          <h1 className="text-3xl font-bold text-center text-[#21BEDA] dark:text-white mb-8">
            My Profile
          </h1>
        
          <div className="panel grid sm:grid-cols-[180px_1fr] gap-7 items-center">
            {/* Profile Image */}
            <div className="flex justify-center items-center">
              <SkeletonImage
                src={user?.photoURL || "https://i.ibb.co/ZVGf7Vn/user.png"}
                alt="User"
                className="w-28 h-28 object-cover rounded-full border-2 border-[#21BEDA] shadow"
              />
            </div>

            {/* User Info */}
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Name</p>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                  {user?.displayName || "User Name"}
                </h3>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                  {user?.email || "user@example.com"}
                </h3>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Membership</p>
                {!isSubscribed ? (
  <button
  onClick={handleSubscribe}
  disabled={verify === true}
  className={`px-4 py-2 text-white rounded shadow ${
    verify
      ? "bg-[#21BEDA] cursor-not-allowed"
      : "bg-[#21BEDA] hover:bg-[#1ca6c0] cursor-pointer"
  }`}
>
  {verify ? "Verified" : `Subscribe: $${subscriptionAmount}/month`}
</button>


                ) : (
                  <span className="inline-block px-4 py-2 bg-green-600 text-white rounded shadow">
                    Status: Verified
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* DaisyUI Modal */}
        {showModal && (
          <dialog id="subscribe_modal" className="modal  modal-open">
            <div className="modal-box bg-gray-100 dark:bg-gray-800 dark:text-white">
              <h3 className="font-bold text-lg">Subscribe Now</h3>
              <p className="py-4">
                To enjoy premium benefits, subscribe now for{" "}
                <span className="font-semibold text-[#21BEDA]">{subscriptionAmount}</span>.
              </p>

              
              {/*  use strip Components */}

              <div className="p-1 ">
                <Elements stripe={stripePromise}>
      <CheckoutForm setVerify={setVerify} subscriptionAmount ={subscriptionAmount } />
    </Elements>



                
              </div>




              <div className="modal-action">

                <form method="dialog" className="space-x-2">
                 
                  <button
                    className="btn btn-outline"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                </form>
              </div>
            </div>
          </dialog>
        )}
      </section>
    </div>
  );
};

export default My_Profile;
