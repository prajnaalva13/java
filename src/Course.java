public class Course {
    private String code;
    private String name;
    private int semester;
    private String type;
    private int credits;

    // Constructor
    public Course(String code, String name, int semester, String type, int credits) {
        this.code = code;
        this.name = name;
        this.semester = semester;
        this.type = type;
        this.credits = credits;
    }

    // Default constructor
    public Course() {
    }

    // Getters
    public String getCode() {
        return code;
    }

    public String getName() {
        return name;
    }

    public int getSemester() {
        return semester;
    }

    public String getType() {
        return type;
    }

    public int getCredits() {
        return credits;
    }

    // Setters
    public void setCode(String code) {
        this.code = code;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setSemester(int semester) {
        this.semester = semester;
    }

    public void setType(String type) {
        this.type = type;
    }

    public void setCredits(int credits) {
        this.credits = credits;
    }
}
