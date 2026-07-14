import react from "react";
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

const Hero = () => {
  const ref = useRef();
  const passwordref = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);
  
  
  useEffect(() => {
    let passwords = localStorage.getItem("passwords");

    if (passwords && passwords !== "undefined") {
      setpasswordArray(JSON.parse(passwords));
    }
  }, []);

  const copyText = (text) => {
    toast("copied to clipboard", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    navigator.clipboard.writeText(text);
  };

  const showPassword = () => {
    passwordref.current.type = "text";
    if (ref.current.src.includes("icons/close.png")) {
      ref.current.src = "icons/eye.png";
      passwordref.current.type = "text";
    } else {
      ref.current.src = "icons/close.png";
      passwordref.current.type = "password";
    }
  };

  const savePassword = () => {
    if (
      form.site.length > 3 &&
      form.username.length > 3 &&
      form.password.length > 3
    ) {
      setpasswordArray([...passwordArray, { ...form, id: uuidv4() }]);

      localStorage.setItem(
        "passwords",
        JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]),
      );
      setform({ site: "", username: "", password: "" });
      toast.success("Password saved successfully.", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    } else {
      toast.error("Error : length must be > 3", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  };
  const secure = () => {
    toast.error(
      <ul>
        Security Tips 
        <li> 1. Use a unique password for every account.</li> 
        <li> 2. Enable two-factor authentication whenever possible.</li> 
        <li> 3. Avoid sharing your passwords.</li> 
        <li> 4. Update passwords regularly.</li> 
      </ul>,
      {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      },
    );
  };

  const deletePassword = (id) => {
    let warning = confirm(
      "Are you sure , Do you want to delete this password ?",
    );
    if (warning) {
      setpasswordArray(passwordArray.filter((item) => item.id !== id));

      localStorage.setItem(
        "passwords",
        JSON.stringify(passwordArray.filter((item) => item.id !== id)),
      );
    }
    toast.info("Password deleted!", {
      position: "top-right",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };

  const editpassword = (id) => {
    setform(passwordArray.filter((item) => item.id === id)[0]);
    setpasswordArray(passwordArray.filter((item) => item.id !== id));

    toast.info("Edit Password!", {
      position: "top-right",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <section className="relative flex-1 pb-6 sm:pb-8">
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />

        <div className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#4f46e5_100%)]"></div>
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-6 sm:px-6 md:py-10">
          <input
            value={form.site}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-transparent border border-slate-500 text-white"
            placeholder="Enter website URL"
            type="text"
            name="site"
            id="site"
          />
          <div className="flex flex-col gap-4 md:flex-row">
            <input
              value={form.username}
              onChange={handleChange}
              className="w-full md:w-1/2 p-3 rounded-lg bg-transparent border border-slate-500 text-white"
              placeholder="Username"
              type="text"
              name="username"
              id="username"
            />
            <div className="relative w-full md:w-1/2">
              <input
                ref={passwordref}
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-500 bg-transparent p-3 text-white"
                placeholder="Password"
                type="password"
                name="password"
                id="password"
              />
              <span
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-white"
                onClick={showPassword}
              >
                <img ref={ref} width={45} src="icons/close.png" alt="" />
              </span>
            </div>
          </div>
          <div className="btn flex justify-center items-center ">
            <button
              onClick={savePassword}
              className="flex w-full cursor-pointer items-center justify-center gap-2 self-center rounded-lg bg-sky-500 px-6 py-3 text-base font-bold text-white transition hover:bg-sky-600 sm:w-auto mt-2 sm:text-lg"
            >
              <lord-icon
                src="https://cdn.lordicon.com/gzqofmcx.json"
                trigger="loop"
                delay="1100"
                state="in-add-card"
                colors="primary:#ffffff"
              ></lord-icon>
              Save Password
            </button> 
            <lord-icon
              className="ml-6 w-6 cursor-pointer"
              onClick={secure}
              src="https://cdn.lordicon.com/aszgxiei.json"
              trigger="hover"
              delay="1500"
              state="in-warning"
              colors="primary:#e83a30"
            ></lord-icon>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-6xl px-2 sm:px-4">
          <h4 className="flex items-center gap-2 pb-4 text-xl font-bold text-white sm:text-2xl ">
            Your Passwords
            <lord-icon
              src="https://cdn.lordicon.com/qwybfpea.json"
              trigger="loop"
              delay="1500"
              state="in-arrow-down"
              colors="primary:#ffffff"
            ></lord-icon>
          </h4>
          {passwordArray.length === 0 && (
            <div className="flex items-center gap-2 px-3 text-white ">
              <lord-icon
                src="https://cdn.lordicon.com/juujmrhr.json"
                trigger="loop"
                delay="1500"
                state="in-error"
                colors="primary:#e83a30"
              ></lord-icon>
              No passwords saved yet.
            </div>
          )}
          {passwordArray.length != 0 && (
            <div className="w-full overflow-x-auto rounded-2xl border border-slate-500">
              <table className="w-full min-w-160 table-auto text-white  ">
                <thead className="bg-sky-500 px-2">
                  <tr>
                    <th className="px-3 py-3 text-sm sm:text-base">Web Site</th>
                    <th className="px-3 py-3 text-sm sm:text-base">Username</th>
                    <th className="px-3 py-3 text-sm sm:text-base">Password</th>
                    <th className="px-3 py-3 text-sm sm:text-base whitespace-nowrap">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-slate-900 ">
                  {passwordArray.map((item, index) => {
                    return (
                      <tr key={index}>
                        <td className="px-3 py-3 text-center sm:px-6">
                          <div className="flex min-w-0 items-center justify-center gap-2">
                            <span className="min-w-0 break-all text-sm sm:text-base">
                              <a href={item.site} target="_blank" rel="noopener noreferrer">{item.site}</a>
                            </span>
                            <lord-icon
                              onClick={() => copyText(item.site)}
                              src="https://cdn.lordicon.com/iykgtsbt.json"
                              trigger="hover"
                              colors="primary:#ffffff"
                              className="w-7 shrink-0 cursor-pointer sm:w-8"
                            ></lord-icon>
                          </div>
                        </td>
                        <td className="min-w-32 px-3 py-3 text-center sm:px-6">
                          <div className="flex min-w-0 items-center justify-center gap-2">
                            <span className="min-w-0 break-all text-sm sm:text-base">
                              {item.username}
                            </span>
                            <lord-icon
                              onClick={() => copyText(item.username)}
                              src="https://cdn.lordicon.com/iykgtsbt.json"
                              trigger="hover"
                              colors="primary:#ffffff"
                              className="w-7 shrink-0 cursor-pointer sm:w-8"
                            ></lord-icon>
                          </div>
                        </td>
                        <td className="min-w-32 px-3 py-3 text-center sm:px-6">
                          <div className="flex min-w-0 items-center justify-center gap-2">
                            <span className="min-w-0 break-all text-sm sm:text-base">
                              {"*".repeat(item.password.length)}
                            </span>
                            <lord-icon
                              onClick={() => copyText(item.password)}
                              src="https://cdn.lordicon.com/iykgtsbt.json"
                              trigger="hover"
                              colors="primary:#ffffff"
                              className="w-7 shrink-0 cursor-pointer sm:w-8"
                            ></lord-icon>
                          </div>
                        </td>
                        <td className="min-w-32 px-3 py-3 text-center sm:px-6">
                          <div className="flex items-center justify-center gap-2">
                            <lord-icon
                              onClick={() => {
                                editpassword(item.id);
                              }}
                              src="https://cdn.lordicon.com/gwlusjdu.json"
                              trigger="hover"
                              colors="primary:#ffffff"
                              className="w-6 cursor-pointer sm:w-7"
                            ></lord-icon>

                            <lord-icon
                              onClick={() => {
                                deletePassword(item.id);
                              }}
                              src="https://cdn.lordicon.com/xyfswyxf.json"
                              trigger="hover"
                              colors="primary:#ffffff"
                              className="w-6 cursor-pointer sm:w-7"
                            ></lord-icon>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Hero;
