document.getElementById("userForm").addEventListener("submit",function(e){

    e.preventDefault();
    // alert ("hi");
    var fullname = document.getElementById("fullname").value;
    var gender = document.querySelector('input[name="gender"]:checked').value;
    var salary = document.getElementById("salary").value;
    var dob = document.getElementById("dob").value;
    var position = document.getElementById("position").value;
    var description = document.getElementById("description").value;


    document.getElementById("result").innerHTML=`
    
    <div class="alert alert-success">
    <button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-bs-dismiss="alert">

</button>


<h5 class="text-primary">Submit Information</h5>
<p><strong>Fullname:</strong>${fullname}</p>
<p><strong>gender:</strong>${gender}</p>
<p><strong>salary:</strong>$${salary}</p>
<p><strong>DOB:</strong>${dob}</p>
<p><strong>position:</strong>${position}</p>
<p><strong>description:</strong>${description}</p>

</div>
    
    
    
    
    
    
    
    `;
});