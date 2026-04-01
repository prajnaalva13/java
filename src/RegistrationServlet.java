import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.bson.Document;

import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.mongodb.client.model.Filters;
import com.mongodb.client.model.UpdateOptions;
import com.mongodb.client.model.Updates;

@WebServlet("/register")
public class RegistrationServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws IOException {

        System.out.println("Servlet HIT via GET");
        resp.setContentType("text/plain");
        resp.getWriter().write("GET WORKING");
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        System.out.println("Servlet HIT: RegistrationServlet (POST)");

        String usn = req.getParameter("usn");
        String name = req.getParameter("name");
        String branch = req.getParameter("branch");

        String[] courseCodes = req.getParameterValues("course_code");

        try {
            MongoDatabase database = DBConnection.getDatabase();
            MongoCollection<Document> studentCollection = database.getCollection("student");
            MongoCollection<Document> registrationCollection = database.getCollection("registration");

            Document studentDoc = new Document("usn", usn)
                    .append("name", name)
                    .append("branch", branch);

            studentCollection.updateOne(
                    Filters.eq("usn", usn),
                    Updates.combine(
                            Updates.set("name", name),
                            Updates.set("branch", branch)
                    ),
                    new UpdateOptions().upsert(true)
            );

            for (String code : courseCodes) {
                Document regDoc = new Document("usn", usn)
                        .append("course_code", code);

                registrationCollection.updateOne(
                        Filters.and(
                                Filters.eq("usn", usn),
                                Filters.eq("course_code", code)
                        ),
                        Updates.combine(
                                Updates.set("usn", usn),
                                Updates.set("course_code", code)
                        ),
                        new UpdateOptions().upsert(true)
                );
            }

            resp.setContentType("text/plain");
            resp.getWriter().write("Registration successful");

        } catch (Exception e) {
            e.printStackTrace();
            resp.sendError(
                    HttpServletResponse.SC_INTERNAL_SERVER_ERROR,
                    "Registration Failed: " + e.getMessage()
            );
        }
    }
}
