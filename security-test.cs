using System.Data.SqlClient;

public class TestController 
{
    public void VulnerableMethod(string input)
    {
        // SQL Injection vulnerability
        string query = "SELECT * FROM Users WHERE id = '" + input + "'";
        
        // Hardcoded password
        string password = "MyPassword123!";
        
        // Performance issue
        System.Threading.Thread.Sleep(5000);
    }
}
