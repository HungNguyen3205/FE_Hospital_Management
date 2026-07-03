import axios from "axios";
import { createToaster } from "@meforma/vue-toaster";
const toaster = createToaster({ position: "top-right" });
export default function (to, from, next) {
  var token = localStorage.getItem("token_admin");
  axios
    .get("http://localhost:3000/api/admin/check-token", {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
    .then((res) => {
      if (res.data.status) {
        localStorage.setItem("ho_ten_admin", res.data.data.name);
        next();
      } else {
        next("/admin/login");
        toaster.error(res.data.message);
      }
    }).catch(() => {
      next("/admin/login");
    });
}
