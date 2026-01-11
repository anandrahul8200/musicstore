using System;
using System.Data.SqlClient;
using System.Web.Mvc;

namespace MvcMusicStore.Controllers
{
    public class TestController : Controller
    {
        // Intentional security issue: SQL Injection vulnerability
        public ActionResult GetUser(string userId)
        {
            string connectionString = "Server=localhost;Database=MusicStore;Trusted_Connection=true;";
            using (SqlConnection connection = new SqlConnection(connectionString))
            {
                // SECURITY ISSUE: Direct string concatenation allows SQL injection
                string query = "SELECT * FROM Users WHERE UserId = '" + userId + "'";
                SqlCommand command = new SqlCommand(query, connection);
                connection.Open();
                var result = command.ExecuteScalar();
                return Json(result, JsonRequestBehavior.AllowGet);
            }
        }

        // Intentional security issue: Hardcoded credentials
        public ActionResult ConnectToDatabase()
        {
            // SECURITY ISSUE: Hardcoded password in source code
            string password = "MySecretPassword123!";
            string connectionString = $"Server=localhost;Database=MusicStore;User=admin;Password={password};";
            
            return View();
        }

        // Performance issue: No async/await for database operations
        public ActionResult SlowOperation()
        {
            System.Threading.Thread.Sleep(5000); // Blocking operation
            return View();
        }
    }
}
