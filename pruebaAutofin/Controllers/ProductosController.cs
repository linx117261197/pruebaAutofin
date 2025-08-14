namespace pruebaAutofin.Controllers
{
    using Microsoft.AspNetCore.Mvc; // Para Controller, ActionResult, HttpPost, ValidateAntiForgeryToken, Bind
    using Microsoft.EntityFrameworkCore; // Si accedes al contexto de la base de datos directamente
    using pruebaAutofin.Models; // Para tus modelos como FacturacionContext, Producto, etc.
    using System.Data;
    using System.Data.Entity;
    using System.Linq;
    using System.Net;
    using System.Web.Mvc;
    using FacturacionWeb.Models;

    public class ProductosController : Controller
    {
        private FacturacionContext db = new FacturacionContext();

        // GET: Productos
        public ActionResult Index()
        {
            return View(db.Productos.ToList());
        }

        // GET: Productos/Create
        public ActionResult Create()
        {
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Create([Bind(Include = "IdProducto,Nombre,Marca,Costo,PrecioVenta")] Producto producto)
        {
            if (ModelState.IsValid)
            {
                db.Productos.Add(producto);
                db.SaveChanges();
                return RedirectToAction("Index");
            }
            return View(producto);
        }

        // GET: Productos/Edit/5
        public ActionResult Edit(int? id)
        {
            if (id == null) return new HttpStatusCodeResult(HttpStatusCode.BadRequest);
            Producto producto = db.Productos.Find(id);
            if (producto == null) return HttpNotFound();
            return View(producto);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Edit([Bind(Include = "IdProducto,Nombre,Marca,Costo,PrecioVenta")] Producto producto)
        {
            if (ModelState.IsValid)
            {
                db.Entry(producto).State = EntityState.Modified;
                db.SaveChanges();
                return RedirectToAction("Index");
            }
            return View(producto);
        }
        
        protected override void Dispose(bool disposing)
        {
            if (disposing) db.Dispose();
            base.Dispose(disposing);
        }
    }
}