
import React, { useEffect, useMemo, useState } from "react";
import {
  FiArrowRight,
  FiBox,
  FiCheck,
  FiChevronRight,
  FiEye,
  FiEyeOff,
  FiHeart,
  FiHome,
  FiLock,
  FiLogOut,
  FiMail,
  FiMapPin,
  FiPackage,
  FiPlus,
  FiShoppingBag,
  FiTag,
  FiTrash2,
  FiUser,
  FiX,
} from "react-icons/fi";

import "./Account.css";
import productData from "../ProductDetails/productData";

const initialAddresses = [
  {
    id: 1,
    type: "Home",
    name: "Default Address",
    address: "Add your delivery address",
    phone: "",
    isDefault: true,
  },
];

const demoOrders = [];

const formatPrice = (price) => {
  if (price === null || price === undefined) return "Price on Request";
  return `₹${Number(price).toLocaleString("en-IN")}`;
};

const Account = () => {
  const [view, setView] = useState("login");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tesorUser")) || null;
    } catch {
      return null;
    }
  });

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
    agree: false,
  });

  const [resetEmail, setResetEmail] = useState("");
  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });

  const [addresses, setAddresses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tesorAddresses")) || initialAddresses;
    } catch {
      return initialAddresses;
    }
  });

  const [addressForm, setAddressForm] = useState({
    type: "Home",
    name: "",
    address: "",
    phone: "",
  });

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [orderFilter, setOrderFilter] = useState("All");
  const [wishlistIds, setWishlistIds] = useState([]);
  const [message, setMessage] = useState("");
  const [passwordForm, setPasswordForm] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  useEffect(() => {
    localStorage.setItem("tesorAddresses", JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  useEffect(() => {
    const readWishlist = () => {
      try {
        const stored = JSON.parse(localStorage.getItem("tesorWishlist")) || [];
        setWishlistIds(Array.isArray(stored) ? stored : []);
      } catch {
        setWishlistIds([]);
      }
    };

    readWishlist();
    window.addEventListener("tesorWishlistUpdated", readWishlist);
    window.addEventListener("storage", readWishlist);

    return () => {
      window.removeEventListener("tesorWishlistUpdated", readWishlist);
      window.removeEventListener("storage", readWishlist);
    };
  }, []);

  const wishlistProducts = useMemo(() => {
    return productData.filter((product) =>
      wishlistIds.includes(String(product.id))
    );
  }, [wishlistIds]);

  const filteredOrders = demoOrders.filter((order) => {
    return orderFilter === "All" || order.status === orderFilter;
  });

  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3500);
  };

  const handleLogin = (event) => {
    event.preventDefault();

    if (!loginForm.email.trim() || !loginForm.password.trim()) {
      showMessage("Please enter your email and password.");
      return;
    }

    // Demo frontend login only. Replace with backend authentication.
    const savedUser = JSON.parse(localStorage.getItem("tesorUser") || "null");

    if (
      savedUser &&
      savedUser.email.toLowerCase() === loginForm.email.toLowerCase()
    ) {
      setUser(savedUser);
      setActiveTab("dashboard");
      setView("dashboard");
      showMessage("Welcome back!");
    } else {
      showMessage("Authentication is not connected yet. Please register for the demo.");
    }
  };

  const handleRegister = (event) => {
    event.preventDefault();

    if (
      !registerForm.name.trim() ||
      !registerForm.email.trim() ||
      !registerForm.password.trim()
    ) {
      showMessage("Please complete all required fields.");
      return;
    }

    if (registerForm.password.length < 8) {
      showMessage("Password must contain at least 8 characters.");
      return;
    }

    if (!registerForm.agree) {
      showMessage("Please accept the Terms and Conditions.");
      return;
    }

    const newUser = {
      name: registerForm.name.trim(),
      email: registerForm.email.trim(),
      phone: "",
    };

    localStorage.setItem("tesorUser", JSON.stringify(newUser));
    setUser(newUser);
    setView("dashboard");
    setActiveTab("dashboard");
    showMessage("Demo account created successfully!");
  };

  const handleForgotPassword = (event) => {
    event.preventDefault();

    if (!resetEmail.trim()) {
      showMessage("Please enter your email address.");
      return;
    }

    showMessage("Password reset service will be available after backend integration.");
  };

  const handleLogout = () => {
    localStorage.removeItem("tesorUser");
    setUser(null);
    setView("login");
    setActiveTab("dashboard");
    setLoginForm({ email: "", password: "" });
    showMessage("You have been logged out.");
  };

  const saveProfile = (event) => {
    event.preventDefault();

    const updatedUser = {
      ...user,
      name: profile.name.trim(),
      email: profile.email.trim(),
      phone: profile.phone.trim(),
    };

    localStorage.setItem("tesorUser", JSON.stringify(updatedUser));
    setUser(updatedUser);
    showMessage("Profile updated successfully.");
  };

  const saveAddress = (event) => {
    event.preventDefault();

    if (
      !addressForm.name.trim() ||
      !addressForm.address.trim() ||
      !addressForm.phone.trim()
    ) {
      showMessage("Please complete all address details.");
      return;
    }

    const newAddress = {
      ...addressForm,
      id: Date.now(),
      isDefault: addresses.length === 0,
    };

    setAddresses((previous) => [...previous, newAddress]);
    setAddressForm({
      type: "Home",
      name: "",
      address: "",
      phone: "",
    });
    setShowAddressForm(false);
    showMessage("Address saved successfully.");
  };

  const deleteAddress = (id) => {
    setAddresses((previous) => {
      const updated = previous.filter((address) => address.id !== id);

      if (updated.length && !updated.some((address) => address.isDefault)) {
        updated[0].isDefault = true;
      }

      return [...updated];
    });

    showMessage("Address removed.");
  };

  const setDefaultAddress = (id) => {
    setAddresses((previous) =>
      previous.map((address) => ({
        ...address,
        isDefault: address.id === id,
      }))
    );

    showMessage("Default address updated.");
  };

  const removeWishlistItem = (id) => {
    const updated = wishlistIds.filter((item) => item !== String(id));
    localStorage.setItem("tesorWishlist", JSON.stringify(updated));
    setWishlistIds(updated);
    window.dispatchEvent(new Event("tesorWishlistUpdated"));
    showMessage("Product removed from wishlist.");
  };

  const addWishlistProductToCart = (product) => {
    try {
      const cart = JSON.parse(localStorage.getItem("tesorCart")) || [];
      const existing = cart.find(
        (item) => String(item.id) === String(product.id)
      );

      if (existing) {
        existing.quantity = Number(existing.quantity || 1) + 1;
      } else {
        cart.push({
          id: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          image: product.images?.[0] || "",
          price: product.price ?? null,
          quantity: 1,
          variants: {},
        });
      }

      localStorage.setItem("tesorCart", JSON.stringify(cart));
      window.dispatchEvent(new Event("tesorCartUpdated"));
      showMessage("Product added to cart.");
    } catch {
      showMessage("Unable to add product to cart.");
    }
  };

  const changePassword = (event) => {
    event.preventDefault();

    if (!passwordForm.current || !passwordForm.next || !passwordForm.confirm) {
      showMessage("Please complete all password fields.");
      return;
    }

    if (passwordForm.next.length < 8) {
      showMessage("New password must contain at least 8 characters.");
      return;
    }

    if (passwordForm.next !== passwordForm.confirm) {
      showMessage("New passwords do not match.");
      return;
    }

    showMessage("Password change requires backend authentication.");
    setPasswordForm({ current: "", next: "", confirm: "" });
  };

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: <FiHome /> },
    { id: "orders", label: "My Orders", icon: <FiPackage /> },
    { id: "wishlist", label: "My Wishlist", icon: <FiHeart /> },
    { id: "addresses", label: "My Addresses", icon: <FiMapPin /> },
    { id: "profile", label: "Profile Details", icon: <FiUser /> },
    { id: "password", label: "Change Password", icon: <FiLock /> },
  ];

  const renderAuthImage = () => (
    <div className="tw-account-auth-visual">
      <img
        src="/images/account/account-hero.webp"
        alt="TESOR WORLD luxury home décor"
      />
      <div className="tw-account-auth-brand">
        <span className="tw-account-brand-tree">✧</span>
        <strong>TESOR</strong>
        <small>WORLD</small>
      </div>
      <div className="tw-account-auth-caption">
        <span>THE ART OF BEAUTIFUL LIVING</span>
        <h2>Make Every Space Feel Like Home.</h2>
      </div>
    </div>
  );

  if (!user || view !== "dashboard") {
    return (
      <main className="tw-account-page">
        <section className="tw-account-auth">
          {renderAuthImage()}

          <div className="tw-account-auth-panel">
            <div className="tw-account-auth-mobile-brand">
              <span>✧</span>
              TESOR WORLD
            </div>

            {view === "login" && (
              <div className="tw-account-auth-form">
                <span className="tw-account-kicker">WELCOME BACK</span>
                <h1>Login to Your Account</h1>
                <p>
                  Access your orders, wishlist and personalised
                  experience with TESOR WORLD.
                </p>

                <form onSubmit={handleLogin}>
                  <label htmlFor="account-login-email">Email Address</label>
                  <div className="tw-account-field">
                    <FiMail />
                    <input
                      id="account-login-email"
                      type="email"
                      placeholder="Enter your email"
                      value={loginForm.email}
                      onChange={(event) =>
                        setLoginForm({
                          ...loginForm,
                          email: event.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <label htmlFor="account-login-password">Password</label>
                  <div className="tw-account-field">
                    <FiLock />
                    <input
                      id="account-login-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={loginForm.password}
                      onChange={(event) =>
                        setLoginForm({
                          ...loginForm,
                          password: event.target.value,
                        })
                      }
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>

                  <button
                    type="button"
                    className="tw-account-forgot-link"
                    onClick={() => setView("forgot")}
                  >
                    Forgot Password?
                  </button>

                  <button className="tw-account-submit" type="submit">
                    Login <FiArrowRight />
                  </button>
                </form>

                <div className="tw-account-auth-switch">
                  Don't have an account?
                  <button onClick={() => setView("register")}>
                    Create Account
                  </button>
                </div>
              </div>
            )}

            {view === "register" && (
              <div className="tw-account-auth-form">
                <span className="tw-account-kicker">JOIN TESOR WORLD</span>
                <h1>Create Your Account</h1>
                <p>
                  Be a part of our exclusive home and lifestyle community.
                </p>

                <form onSubmit={handleRegister}>
                  <label htmlFor="account-register-name">Full Name</label>
                  <div className="tw-account-field">
                    <FiUser />
                    <input
                      id="account-register-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={registerForm.name}
                      onChange={(event) =>
                        setRegisterForm({
                          ...registerForm,
                          name: event.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <label htmlFor="account-register-email">Email Address</label>
                  <div className="tw-account-field">
                    <FiMail />
                    <input
                      id="account-register-email"
                      type="email"
                      placeholder="Enter your email"
                      value={registerForm.email}
                      onChange={(event) =>
                        setRegisterForm({
                          ...registerForm,
                          email: event.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <label htmlFor="account-register-password">Password</label>
                  <div className="tw-account-field">
                    <FiLock />
                    <input
                      id="account-register-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Minimum 8 characters"
                      value={registerForm.password}
                      onChange={(event) =>
                        setRegisterForm({
                          ...registerForm,
                          password: event.target.value,
                        })
                      }
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>

                  <label className="tw-account-terms">
                    <input
                      type="checkbox"
                      checked={registerForm.agree}
                      onChange={(event) =>
                        setRegisterForm({
                          ...registerForm,
                          agree: event.target.checked,
                        })
                      }
                    />
                    <span>
                      I agree to the Terms & Conditions and Privacy Policy.
                    </span>
                  </label>

                  <button className="tw-account-submit" type="submit">
                    Create Account <FiArrowRight />
                  </button>
                </form>

                <div className="tw-account-auth-switch">
                  Already have an account?
                  <button onClick={() => setView("login")}>Login</button>
                </div>
              </div>
            )}

            {view === "forgot" && (
              <div className="tw-account-auth-form">
                <span className="tw-account-kicker">ACCOUNT RECOVERY</span>
                <h1>Forgot Your Password?</h1>
                <p>
                  Enter your email address to request a password reset link.
                </p>

                <form onSubmit={handleForgotPassword}>
                  <label htmlFor="account-reset-email">Email Address</label>
                  <div className="tw-account-field">
                    <FiMail />
                    <input
                      id="account-reset-email"
                      type="email"
                      placeholder="Enter your registered email"
                      value={resetEmail}
                      onChange={(event) => setResetEmail(event.target.value)}
                      required
                    />
                  </div>

                  <button className="tw-account-submit" type="submit">
                    Send Reset Link <FiArrowRight />
                  </button>
                </form>

                <div className="tw-account-auth-switch">
                  Remember your password?
                  <button onClick={() => setView("login")}>Login</button>
                </div>
              </div>
            )}
          </div>
        </section>

        {message && (
          <div className="tw-account-toast" role="status">
            <FiCheck /> {message}
            <button onClick={() => setMessage("")} aria-label="Dismiss">
              <FiX />
            </button>
          </div>
        )}
      </main>
    );
  }

  return (
    <main className="tw-account-page tw-account-dashboard-page">
      <div className="tw-account-dashboard-layout">
        {/* SIDEBAR */}
        <aside className="tw-account-sidebar">
          <div className="tw-account-user">
            <div className="tw-account-avatar">
              <FiUser />
            </div>
            <div>
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </div>
          </div>

          <nav className="tw-account-side-nav">
            {sidebarItems.map((item) => (
              <button
                type="button"
                key={item.id}
                className={activeTab === item.id ? "active" : ""}
                onClick={() => setActiveTab(item.id)}
              >
                {item.icon}
                {item.label}
                <FiChevronRight className="tw-account-side-arrow" />
              </button>
            ))}

            <button
              type="button"
              className="tw-account-logout"
              onClick={handleLogout}
            >
              <FiLogOut />
              Logout
            </button>
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <section className="tw-account-content">
          {activeTab === "dashboard" && (
            <>
              <div className="tw-account-page-heading">
                <span className="tw-account-kicker">YOUR PERSONAL SPACE</span>
                <h1>My Account</h1>
                <p>Welcome back, {user.name}!</p>
              </div>

              <div className="tw-account-stats">
                <div>
                  <span><FiPackage /></span>
                  <strong>{demoOrders.length}</strong>
                  <small>Total Orders</small>
                </div>
                <div>
                  <span><FiHeart /></span>
                  <strong>{wishlistIds.length}</strong>
                  <small>Wishlist Items</small>
                </div>
                <div>
                  <span><FiMapPin /></span>
                  <strong>{addresses.length}</strong>
                  <small>Saved Addresses</small>
                </div>
                <div>
                  <span><FiTag /></span>
                  <strong>0</strong>
                  <small>Active Coupons</small>
                </div>
              </div>

              <div className="tw-account-section-title">
                <h2>Recent Orders</h2>
                <button onClick={() => setActiveTab("orders")}>
                  View All Orders <FiArrowRight />
                </button>
              </div>

              {demoOrders.length === 0 ? (
                <div className="tw-account-empty">
                  <FiShoppingBag />
                  <h3>No orders yet</h3>
                  <p>Your purchases will appear here once you place an order.</p>
                  <a href="/shop">Explore Collections <FiArrowRight /></a>
                </div>
              ) : (
                <div className="tw-account-order-list">
                  {demoOrders.slice(0, 3).map((order) => (
                    <div className="tw-account-order-row" key={order.id}>
                      <div>
                        <strong>{order.id}</strong>
                        <span>{order.name}</span>
                      </div>
                      <span className={`tw-account-status ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                      <strong>{formatPrice(order.total)}</strong>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === "orders" && (
            <>
              <div className="tw-account-page-heading">
                <span className="tw-account-kicker">PURCHASE HISTORY</span>
                <h1>My Orders</h1>
                <p>Track and manage your purchases.</p>
              </div>

              <div className="tw-account-filter-tabs">
                {["All", "Processing", "Shipped", "Delivered", "Cancelled"].map(
                  (filter) => (
                    <button
                      type="button"
                      key={filter}
                      className={orderFilter === filter ? "active" : ""}
                      onClick={() => setOrderFilter(filter)}
                    >
                      {filter}
                    </button>
                  )
                )}
              </div>

              {filteredOrders.length === 0 ? (
                <div className="tw-account-empty">
                  <FiPackage />
                  <h3>No orders found</h3>
                  <p>Your order history will appear here.</p>
                  <a href="/shop">Start Shopping <FiArrowRight /></a>
                </div>
              ) : (
                <div className="tw-account-order-list">
                  {filteredOrders.map((order) => (
                    <div className="tw-account-order-row" key={order.id}>
                      <div>
                        <strong>{order.id}</strong>
                        <span>{order.name}</span>
                      </div>
                      <span className={`tw-account-status ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                      <strong>{formatPrice(order.total)}</strong>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === "wishlist" && (
            <>
              <div className="tw-account-page-heading">
                <span className="tw-account-kicker">YOUR SAVED FAVOURITES</span>
                <h1>My Wishlist</h1>
                <p>Keep the pieces you love close.</p>
              </div>

              {wishlistProducts.length === 0 ? (
                <div className="tw-account-empty">
                  <FiHeart />
                  <h3>Your wishlist is empty</h3>
                  <p>Save your favourite products to find them here.</p>
                  <a href="/shop">Explore Products <FiArrowRight /></a>
                </div>
              ) : (
                <div className="tw-account-wishlist-grid">
                  {wishlistProducts.map((product) => (
                    <article className="tw-account-wishlist-card" key={product.id}>
                      <button
                        type="button"
                        className="tw-account-remove"
                        onClick={() => removeWishlistItem(product.id)}
                        aria-label="Remove from wishlist"
                      >
                        <FiTrash2 />
                      </button>

                      <a href={`/product/${product.slug}`}>
                        <img
                          src={product.images?.[0] || "/images/placeholder-product.webp"}
                          alt={product.name}
                        />
                      </a>

                      <span>{product.category}</span>
                      <h3>{product.name}</h3>
                      <strong>{formatPrice(product.price)}</strong>

                      <button
                        type="button"
                        className="tw-account-add-cart"
                        onClick={() => addWishlistProductToCart(product)}
                      >
                        <FiShoppingBag /> Add to Cart
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === "addresses" && (
            <>
              <div className="tw-account-section-title tw-account-address-heading">
                <div className="tw-account-page-heading">
                  <span className="tw-account-kicker">DELIVERY DETAILS</span>
                  <h1>My Addresses</h1>
                  <p>Manage your delivery addresses.</p>
                </div>

                <button
                  type="button"
                  className="tw-account-add-address"
                  onClick={() => setShowAddressForm(!showAddressForm)}
                >
                  <FiPlus /> Add New Address
                </button>
              </div>

              {showAddressForm && (
                <form className="tw-account-form-card" onSubmit={saveAddress}>
                  <h3>Add a New Address</h3>

                  <label>Address Type</label>
                  <select
                    value={addressForm.type}
                    onChange={(event) =>
                      setAddressForm({ ...addressForm, type: event.target.value })
                    }
                  >
                    <option>Home</option>
                    <option>Office</option>
                    <option>Other</option>
                  </select>

                  <label>Recipient Name</label>
                  <input
                    value={addressForm.name}
                    onChange={(event) =>
                      setAddressForm({ ...addressForm, name: event.target.value })
                    }
                    placeholder="Full name"
                    required
                  />

                  <label>Complete Address</label>
                  <textarea
                    value={addressForm.address}
                    onChange={(event) =>
                      setAddressForm({ ...addressForm, address: event.target.value })
                    }
                    placeholder="House, street, city, state and PIN code"
                    required
                  />

                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={addressForm.phone}
                    onChange={(event) =>
                      setAddressForm({ ...addressForm, phone: event.target.value })
                    }
                    placeholder="Mobile number"
                    required
                  />

                  <div className="tw-account-form-actions">
                    <button type="submit" className="tw-account-submit">
                      Save Address <FiCheck />
                    </button>
                    <button
                      type="button"
                      className="tw-account-cancel"
                      onClick={() => setShowAddressForm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="tw-account-address-grid">
                {addresses.map((address) => (
                  <article className="tw-account-address-card" key={address.id}>
                    <div className="tw-account-address-card-top">
                      <span><FiMapPin /> {address.type}</span>
                      {address.isDefault && <small>DEFAULT</small>}
                    </div>

                    <h3>{address.name}</h3>
                    <p>{address.address}</p>
                    <p>{address.phone}</p>

                    <div className="tw-account-address-actions">
                      {!address.isDefault && (
                        <button onClick={() => setDefaultAddress(address.id)}>
                          Set as Default
                        </button>
                      )}
                      <button
                        className="delete"
                        onClick={() => deleteAddress(address.id)}
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {activeTab === "profile" && (
            <>
              <div className="tw-account-page-heading">
                <span className="tw-account-kicker">PERSONAL INFORMATION</span>
                <h1>Profile Details</h1>
                <p>Update your personal information.</p>
              </div>

              <form className="tw-account-form-card" onSubmit={saveProfile}>
                <div className="tw-account-profile-avatar">
                  <FiUser />
                </div>

                <label>Full Name</label>
                <input
                  value={profile.name}
                  onChange={(event) =>
                    setProfile({ ...profile, name: event.target.value })
                  }
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(event) =>
                    setProfile({ ...profile, email: event.target.value })
                  }
                  required
                />

                <label>Mobile Number</label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(event) =>
                    setProfile({ ...profile, phone: event.target.value })
                  }
                  placeholder="Enter mobile number"
                />

                <button type="submit" className="tw-account-submit">
                  Update Profile <FiArrowRight />
                </button>
              </form>
            </>
          )}

          {activeTab === "password" && (
            <>
              <div className="tw-account-page-heading">
                <span className="tw-account-kicker">ACCOUNT SECURITY</span>
                <h1>Change Password</h1>
                <p>Keep your account secure.</p>
              </div>

              <form className="tw-account-form-card" onSubmit={changePassword}>
                <label>Current Password</label>
                <input
                  type="password"
                  value={passwordForm.current}
                  onChange={(event) =>
                    setPasswordForm({ ...passwordForm, current: event.target.value })
                  }
                  required
                />

                <label>New Password</label>
                <div className="tw-account-field">
                  <FiLock />
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={passwordForm.next}
                    onChange={(event) =>
                      setPasswordForm({ ...passwordForm, next: event.target.value })
                    }
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    aria-label="Toggle new password visibility"
                  >
                    {showNewPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                <label>Confirm New Password</label>
                <input
                  type="password"
                  value={passwordForm.confirm}
                  onChange={(event) =>
                    setPasswordForm({ ...passwordForm, confirm: event.target.value })
                  }
                  required
                />

                <button type="submit" className="tw-account-submit">
                  Update Password <FiArrowRight />
                </button>
              </form>
            </>
          )}
        </section>

        {/* PROMO PANEL */}
        <aside className="tw-account-promo">
          <img
            src="/images/account/account-promo.webp"
            alt="TESOR WORLD luxury collection"
          />
          <div>
            <span>DISCOVER TESOR</span>
            <h2>Explore New Collections</h2>
            <p>Discover timeless pieces for your home.</p>
            <a href="/shop">
              Shop Now <FiArrowRight />
            </a>
          </div>
        </aside>
      </div>

      {message && (
        <div className="tw-account-toast" role="status">
          <FiCheck /> {message}
          <button onClick={() => setMessage("")} aria-label="Dismiss">
            <FiX />
          </button>
        </div>
      )}
    </main>
  );
};

export default Account;
